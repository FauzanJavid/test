"use client";

import { FileText, Plus, Eye, Clock, CheckCircle, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const salesOrders = [
  { 
    id: "SO-001", 
    customer: "ABC Corp", 
    amount: 3500.00, 
    status: "Confirmed", 
    date: "2024-01-15",
    items: 3,
    invoice: "INV-001"
  },
  { 
    id: "SO-002", 
    customer: "John Smith", 
    amount: 1200.00, 
    status: "Delivered", 
    date: "2024-01-14",
    items: 1,
    invoice: "INV-002"
  },
  { 
    id: "SO-003", 
    customer: "Tech Solutions Ltd", 
    amount: 2800.00, 
    status: "Pending", 
    date: "2024-01-16",
    items: 4,
    invoice: null
  },
  { 
    id: "SO-004", 
    customer: "Office Supplies Co", 
    amount: 650.00, 
    status: "Draft", 
    date: "2024-01-16",
    items: 2,
    invoice: null
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-warning-10 text-warning-600";
    case "Confirmed": return "bg-info-10 text-info-500";
    case "Delivered": return "bg-success-10 text-success-700";
    case "Draft": return "bg-primary-grey/10 text-primary-grey";
    default: return "bg-primary-grey/10 text-primary-grey";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Pending": return <Clock className="w-3 h-3" />;
    case "Confirmed": return <CheckCircle className="w-3 h-3" />;
    case "Delivered": return <CheckCircle className="w-3 h-3" />;
    case "Draft": return <Clock className="w-3 h-3" />;
    default: return <Clock className="w-3 h-3" />;
  }
};

export default function SalesOrdersCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-success-10 rounded-full">
            <FileText className="w-6 h-6 text-success-700" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Sales Orders</h3>
        </div>
        <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3">
          <Plus className="w-4 h-4 mr-2" />
          New Order
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Total Orders</p>
          <p className="text-primary-black font-semibold text-lg">{salesOrders.length}</p>
        </div>
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Pending</p>
          <p className="text-warning-600 font-semibold text-lg">
            {salesOrders.filter(so => so.status === "Pending").length}
          </p>
        </div>
        <div className="bg-primary-bg rounded-2xl p-3 text-center">
          <p className="text-primary-grey text-sm">Revenue</p>
          <p className="text-primary-black font-semibold text-lg">
            ${salesOrders.reduce((sum, so) => sum + so.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Sales Orders List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {salesOrders.map((order) => (
          <div key={order.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-primary-black font-medium text-lg">{order.id}</h4>
                <p className="text-primary-grey text-sm">{order.customer}</p>
                {order.invoice && (
                  <p className="text-primary-green text-xs">Invoice: {order.invoice}</p>
                )}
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
            <div className="flex justify-end mt-3 space-x-2">
              <Button variant="outline" size="sm" className="rounded-full">
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
              {!order.invoice && order.status !== "Draft" && (
                <Button size="sm" className="rounded-full bg-primary-green hover:bg-primary-green/90">
                  <DollarSign className="w-3 h-3 mr-1" />
                  Invoice
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
