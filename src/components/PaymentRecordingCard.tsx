"use client";

import { CreditCard, Plus, ArrowUpRight, ArrowDownLeft, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const payments = [
  { 
    id: "PAY-001", 
    type: "Incoming", 
    amount: 3500.00, 
    status: "Completed", 
    date: "2024-01-15",
    from: "ABC Corp",
    method: "Bank Transfer",
    reference: "TXN-123456"
  },
  { 
    id: "PAY-002", 
    type: "Outgoing", 
    amount: 1200.00, 
    status: "Pending", 
    date: "2024-01-16",
    to: "XYZ Suppliers",
    method: "Check",
    reference: "CHK-789"
  },
  { 
    id: "PAY-003", 
    type: "Incoming", 
    amount: 2800.00, 
    status: "Completed", 
    date: "2024-01-14",
    from: "John Smith",
    method: "Cash",
    reference: "CASH-001"
  },
  { 
    id: "PAY-004", 
    type: "Outgoing", 
    amount: 450.00, 
    status: "Scheduled", 
    date: "2024-01-17",
    to: "Office Supplies Co",
    method: "Bank Transfer",
    reference: "TXN-789012"
  },
];

const getTypeColor = (type: string) => {
  return type === "Incoming" ? "bg-success-10 text-success-700" : "bg-danger-10 text-danger-500";
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completed": return "bg-success-10 text-success-700";
    case "Pending": return "bg-warning-10 text-warning-600";
    case "Scheduled": return "bg-info-10 text-info-500";
    default: return "bg-primary-grey/10 text-primary-grey";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Completed": return <CheckCircle className="w-3 h-3" />;
    case "Pending": return <Clock className="w-3 h-3" />;
    case "Scheduled": return <Clock className="w-3 h-3" />;
    default: return <Clock className="w-3 h-3" />;
  }
};

export default function PaymentRecordingCard() {
  const totalIncoming = payments
    .filter(p => p.type === "Incoming" && p.status === "Completed")
    .reduce((sum, p) => sum + p.amount, 0);
  
  const totalOutgoing = payments
    .filter(p => p.type === "Outgoing" && p.status === "Completed")
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-info-10 rounded-full">
            <CreditCard className="w-6 h-6 text-info-500" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Payments</h3>
        </div>
        <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3">
          <Plus className="w-4 h-4 mr-2" />
          Record Payment
        </Button>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-success-10 rounded-2xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ArrowDownLeft className="w-4 h-4 text-success-700" />
            <p className="text-success-700 text-sm font-medium">Incoming</p>
          </div>
          <p className="text-success-700 font-semibold text-xl">${totalIncoming.toLocaleString()}</p>
        </div>
        <div className="bg-danger-10 rounded-2xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ArrowUpRight className="w-4 h-4 text-danger-500" />
            <p className="text-danger-500 text-sm font-medium">Outgoing</p>
          </div>
          <p className="text-danger-500 font-semibold text-xl">${totalOutgoing.toLocaleString()}</p>
        </div>
      </div>

      {/* Payments List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {payments.map((payment) => (
          <div key={payment.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-primary-black font-medium text-lg">{payment.id}</h4>
                <p className="text-primary-grey text-sm">
                  {payment.type === "Incoming" ? `From: ${payment.from}` : `To: ${payment.to}`}
                </p>
                <p className="text-primary-grey text-xs">{payment.method} • {payment.reference}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-1">
                  {payment.type === "Incoming" ? (
                    <ArrowDownLeft className="w-4 h-4 text-success-700" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-danger-500" />
                  )}
                  <p className={`font-semibold text-lg ${
                    payment.type === "Incoming" ? "text-success-700" : "text-danger-500"
                  }`}>
                    ${payment.amount.toLocaleString()}
                  </p>
                </div>
                <Badge className={getStatusColor(payment.status)}>
                  {getStatusIcon(payment.status)}
                  <span className="ml-1">{payment.status}</span>
                </Badge>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm text-primary-grey">
              <span>{payment.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
