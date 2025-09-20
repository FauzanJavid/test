"use client";

import { Package, Download, Calendar, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stockData = [
  { 
    id: 1, 
    name: "Office Chair", 
    category: "Furniture", 
    currentStock: 15, 
    minStock: 10, 
    maxStock: 50,
    unitPrice: 299.99,
    totalValue: 4499.85,
    status: "Good"
  },
  { 
    id: 2, 
    name: "Laptop", 
    category: "Electronics", 
    currentStock: 3, 
    minStock: 5, 
    maxStock: 20,
    unitPrice: 1299.99,
    totalValue: 3899.97,
    status: "Low"
  },
  { 
    id: 3, 
    name: "Printer Paper", 
    category: "Office Supplies", 
    currentStock: 25, 
    minStock: 15, 
    maxStock: 100,
    unitPrice: 12.99,
    totalValue: 324.75,
    status: "Good"
  },
  { 
    id: 4, 
    name: "Desk Lamp", 
    category: "Furniture", 
    currentStock: 0, 
    minStock: 5, 
    maxStock: 25,
    unitPrice: 89.99,
    totalValue: 0,
    status: "Out of Stock"
  },
  { 
    id: 5, 
    name: "Wireless Mouse", 
    category: "Electronics", 
    currentStock: 8, 
    minStock: 10, 
    maxStock: 30,
    unitPrice: 45.99,
    totalValue: 367.92,
    status: "Low"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Good": return "bg-success-10 text-success-700";
    case "Low": return "bg-warning-10 text-warning-600";
    case "Out of Stock": return "bg-danger-10 text-danger-500";
    default: return "bg-primary-grey/10 text-primary-grey";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Good": return <CheckCircle className="w-3 h-3" />;
    case "Low": return <AlertTriangle className="w-3 h-3" />;
    case "Out of Stock": return <AlertTriangle className="w-3 h-3" />;
    default: return <CheckCircle className="w-3 h-3" />;
  }
};

export default function StockStatementCard() {
  const totalItems = stockData.length;
  const lowStockItems = stockData.filter(item => item.status === "Low" || item.status === "Out of Stock").length;
  const totalValue = stockData.reduce((sum, item) => sum + item.totalValue, 0);

  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-warning-10 rounded-full">
            <Package className="w-6 h-6 text-warning-600" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Stock Statement</h3>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="rounded-full px-4">
            <Calendar className="w-4 h-4 mr-2" />
            Period
          </Button>
          <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-4">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stock Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-bg rounded-2xl p-4 text-center">
          <p className="text-primary-grey text-sm">Total Items</p>
          <p className="text-primary-black font-semibold text-xl">{totalItems}</p>
        </div>
        <div className="bg-warning-10 rounded-2xl p-4 text-center">
          <p className="text-warning-600 text-sm">Low Stock</p>
          <p className="text-warning-600 font-semibold text-xl">{lowStockItems}</p>
        </div>
        <div className="bg-success-10 rounded-2xl p-4 text-center">
          <p className="text-success-700 text-sm">Total Value</p>
          <p className="text-success-700 font-semibold text-xl">${totalValue.toLocaleString()}</p>
        </div>
      </div>

      {/* Stock Items List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {stockData.map((item) => (
          <div key={item.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-primary-black font-medium text-lg">{item.name}</h4>
                <p className="text-primary-grey text-sm">{item.category}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge className={getStatusColor(item.status)}>
                    {getStatusIcon(item.status)}
                    <span className="ml-1">{item.status}</span>
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary-black font-semibold text-lg">${item.totalValue.toLocaleString()}</p>
                <p className="text-primary-grey text-sm">${item.unitPrice} each</p>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm text-primary-grey">
              <span>Stock: {item.currentStock} units</span>
              <span>Min: {item.minStock} | Max: {item.maxStock}</span>
            </div>
            {item.status === "Low" || item.status === "Out of Stock" ? (
              <div className="mt-2 p-2 bg-warning-10 rounded-lg">
                <p className="text-warning-600 text-xs">
                  ⚠️ {item.status === "Out of Stock" ? "Out of stock" : "Stock level is low"}
                </p>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
