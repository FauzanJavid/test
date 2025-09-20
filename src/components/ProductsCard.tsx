"use client";

import { useState } from "react";
import { Package, Plus, Search, Filter, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useProducts, useDeleteProduct } from "@/hooks/useProducts";
import ProductForm from "@/components/forms/ProductForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsCard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const { data: productsData, isLoading, error } = useProducts({
    search: searchTerm,
    limit: 5,
  });

  const deleteProductMutation = useDeleteProduct();

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProductMutation.mutateAsync(id);
    }
  };

  const products = productsData?.data || [];
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-success-10 rounded-full flex items-center justify-center">
            <Package className="w-6 h-6 text-success-700" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium leading-none">Products</h3>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3 flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm
              onSuccess={() => {
                setIsAddDialogOpen(false);
              }}
              onCancel={() => setIsAddDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-grey w-4 h-4" />
          <Input 
            placeholder="Search products..." 
            className="pl-10 bg-primary-bg border-0 rounded-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="rounded-full px-4">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Products List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-primary-bg rounded-2xl p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <div className="flex space-x-2">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
          ))
        ) : error ? (
          <div className="text-center py-8 text-red-600">
            Failed to load products. Please try again.
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No products found. Add your first product!
          </div>
        ) : (
          products.map((product) => (
            <div key={product.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="text-primary-black font-medium text-lg leading-tight">{product.name}</h4>
                  <div className="flex items-center space-x-2 mt-2">
                    {product.category && (
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                    )}
                    <Badge 
                      variant="outline"
                      className="text-xs bg-info-10 text-info-500"
                    >
                      {product.unit}
                    </Badge>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-primary-black font-semibold text-lg leading-tight">
                    ₹{product.sellingPrice?.toFixed(2) || '0.00'}
                  </p>
                  <p className="text-primary-grey text-sm">{product.taxRate}% Tax</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm text-primary-grey">
                <span>HSN: {product.hsnCode || 'N/A'}</span>
                <span>Stock: {product.stockQuantity}</span>
              </div>
              <div className="flex justify-end space-x-1 mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditingProduct(product)}
                  className="h-8 w-8 p-0"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Product Dialog */}
      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <ProductForm
              initialData={editingProduct}
              isEditing={true}
              onSuccess={() => {
                setEditingProduct(null);
              }}
              onCancel={() => setEditingProduct(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
