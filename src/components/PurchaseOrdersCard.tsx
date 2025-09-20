"use client";

import { ShoppingCart, Plus, Eye, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const purchaseOrders = [
  { 
    id: "PO-001", 
    vendor: "XYZ Suppliers", 
    amount: 2500.00, 
    status: "Pending", 
    date: "2024-01-15",
    items: 5
  },
  { 
    id: "PO-002", 
    vendor: "Tech Solutions Ltd", 
    amount: 1800.00, 
    status: "Approved", 
    date: "2024-01-14",
    items: 3
  },
  { 
    id: "PO-003", 
    vendor: "Office Supplies Co", 
    amount: 450.00, 
    status: "Delivered", 
    date: "2024-01-12",
    items: 8
  },
  { 
    id: "PO-004", 
    vendor: "ABC Corp", 
    amount: 3200.00, 
    status: "Draft", 
    date: "2024-01-16",
    items: 2
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-warning-10 text-warning-600";
    case "Approved": return "bg-info-10 text-info-500";
    case "Delivered": return "bg-success-10 text-success-700";
    case "Draft": return "bg-primary-grey/10 text-primary-grey";
    default: return "bg-primary-grey/10 text-primary-grey";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Pending": return <Clock className="w-3 h-3" />;
    case "Approved": return <CheckCircle className="w-3 h-3" />;
    case "Delivered": return <CheckCircle className="w-3 h-3" />;
    case "Draft": return <Clock className="w-3 h-3" />;
    default: return <Clock className="w-3 h-3" />;
  }
};

export default function PurchaseOrdersCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-warning-10 rounded-full">
            <ShoppingCart className="w-6 h-6 text-warning-600" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Purchase Orders</h3>
        </div>
        <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3">
          <Plus className="w-4 h-4 mr-2" />
          New PO
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Total POs</p>
          <p className="text-primary-black font-semibold text-lg">{purchaseOrders.length}</p>
        </div>
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Pending</p>
          <p className="text-warning-600 font-semibold text-lg">
            {purchaseOrders.filter(po => po.status === "Pending").length}
          </p>
        </div>
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Total Value</p>
          <p className="text-primary-black font-semibold text-lg">
            ${purchaseOrders.reduce((sum, po) => sum + po.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Purchase Orders List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {purchaseOrders.map((order) => (
          <div key={order.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-primary-black font-medium text-lg">{order.id}</h4>
                <p className="text-primary-grey text-sm">{order.vendor}</p>
              </div>
              <div className="text-right">
                <p className="text-primary-black font-semibold text-lg">${order.amount.toLocaleString()}</p>
                <Badge className={getStatusColor(order.status)}>
                  {getStatusIcon(order.status)}
                  <span className="ml-1">{order.status}</span>
                </Badge>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm text-primary-grey">
              <span>{order.items} items</span>
              <span>{order.date}</span>
            </div>
            <div className="flex justify-end mt-3">
              <Button variant="outline" size="sm" className="rounded-full">
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
