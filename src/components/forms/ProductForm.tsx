"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "@/lib/validations/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Save, X, Package } from "lucide-react";
import { toast } from "sonner";
import { HSNService } from "@/lib/hsn/hsn-utils";

interface ProductFormProps {
  initialData?: Partial<ProductInput>;
  onSuccess?: (product: any) => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

export default function ProductForm({
  initialData,
  onSuccess,
  onCancel,
  isEditing = false,
}: ProductFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [hsnSuggestions, setHsnSuggestions] = useState<any[]>([]);
  const [showHsnSuggestions, setShowHsnSuggestions] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      sku: initialData?.sku || "",
      hsnCode: initialData?.hsnCode || "",
      category: initialData?.category || "",
      unit: initialData?.unit || "PCS",
      purchasePrice: initialData?.purchasePrice || 0,
      sellingPrice: initialData?.sellingPrice || 0,
      taxRate: initialData?.taxRate || 0,
      stockQuantity: initialData?.stockQuantity || 0,
      minStockLevel: initialData?.minStockLevel || 0,
    },
  });

  const hsnCode = watch("hsnCode");
  const category = watch("category");

  const handleHsnCodeChange = (value: string) => {
    setValue("hsnCode", value);
    if (value.length >= 4) {
      const suggestions = HSNService.searchHSNCodes(value);
      setHsnSuggestions(suggestions);
      setShowHsnSuggestions(true);
    } else {
      setShowHsnSuggestions(false);
    }
  };

  const handleHsnSelect = (hsn: any) => {
    setValue("hsnCode", hsn.code);
    setValue("category", hsn.category);
    setValue("taxRate", hsn.gstRate);
    setShowHsnSuggestions(false);
  };

  const onSubmit = async (data: ProductInput) => {
    setIsLoading(true);
    try {
      const url = isEditing && initialData?.id 
        ? `/api/products/${initialData.id}`
        : "/api/products";
      
      const method = isEditing ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save product");
      }

      const result = await response.json();
      toast.success(
        isEditing ? "Product updated successfully" : "Product created successfully"
      );
      onSuccess?.(result);
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to save product"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Package className="w-5 h-5" />
          <span>{isEditing ? "Edit Product" : "Add New Product"}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="Enter product name"
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input
                  id="sku"
                  {...register("sku")}
                  placeholder="Enter SKU"
                />
                {errors.sku && (
                  <p className="text-sm text-red-600">{errors.sku.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Enter product description"
                rows={3}
              />
              {errors.description && (
                <p className="text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>

          {/* HSN and Tax Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">HSN and Tax Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hsnCode">HSN Code</Label>
                <div className="relative">
                  <Input
                    id="hsnCode"
                    value={hsnCode}
                    onChange={(e) => handleHsnCodeChange(e.target.value)}
                    placeholder="Enter HSN code"
                  />
                  {showHsnSuggestions && hsnSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                      {hsnSuggestions.map((hsn, index) => (
                        <div
                          key={index}
                          className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          onClick={() => handleHsnSelect(hsn)}
                        >
                          <div className="font-medium">{hsn.code}</div>
                          <div className="text-sm text-gray-600">{hsn.description}</div>
                          <div className="text-xs text-gray-500">
                            {hsn.category} • {hsn.gstRate}% GST
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {errors.hsnCode && (
                  <p className="text-sm text-red-600">{errors.hsnCode.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  {...register("category")}
                  placeholder="Enter category"
                />
                {errors.category && (
                  <p className="text-sm text-red-600">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="unit">Unit</Label>
                <Select
                  value={watch("unit")}
                  onValueChange={(value) => setValue("unit", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PCS">Pieces</SelectItem>
                    <SelectItem value="KG">Kilograms</SelectItem>
                    <SelectItem value="LTR">Liters</SelectItem>
                    <SelectItem value="MTR">Meters</SelectItem>
                    <SelectItem value="SQM">Square Meters</SelectItem>
                    <SelectItem value="CBM">Cubic Meters</SelectItem>
                  </SelectContent>
                </Select>
                {errors.unit && (
                  <p className="text-sm text-red-600">{errors.unit.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="taxRate">Tax Rate (%)</Label>
                <Input
                  id="taxRate"
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  {...register("taxRate", { valueAsNumber: true })}
                  placeholder="Enter tax rate"
                />
                {errors.taxRate && (
                  <p className="text-sm text-red-600">{errors.taxRate.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Pricing Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Pricing Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="purchasePrice">Purchase Price</Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("purchasePrice", { valueAsNumber: true })}
                  placeholder="Enter purchase price"
                />
                {errors.purchasePrice && (
                  <p className="text-sm text-red-600">{errors.purchasePrice.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellingPrice">Selling Price</Label>
                <Input
                  id="sellingPrice"
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("sellingPrice", { valueAsNumber: true })}
                  placeholder="Enter selling price"
                />
                {errors.sellingPrice && (
                  <p className="text-sm text-red-600">{errors.sellingPrice.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Inventory Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Inventory Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stockQuantity">Current Stock</Label>
                <Input
                  id="stockQuantity"
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("stockQuantity", { valueAsNumber: true })}
                  placeholder="Enter current stock"
                />
                {errors.stockQuantity && (
                  <p className="text-sm text-red-600">{errors.stockQuantity.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="minStockLevel">Minimum Stock Level</Label>
                <Input
                  id="minStockLevel"
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("minStockLevel", { valueAsNumber: true })}
                  placeholder="Enter minimum stock level"
                />
                {errors.minStockLevel && (
                  <p className="text-sm text-red-600">{errors.minStockLevel.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isLoading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
