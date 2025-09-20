"use client";

import { BookOpen, Plus, ChevronRight, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const accounts = [
  { 
    id: 1, 
    name: "Assets", 
    type: "Asset", 
    balance: 125000, 
    subAccounts: ["Cash", "Bank", "Inventory", "Equipment"] 
  },
  { 
    id: 2, 
    name: "Liabilities", 
    type: "Liability", 
    balance: 45000, 
    subAccounts: ["Accounts Payable", "Loans", "Accrued Expenses"] 
  },
  { 
    id: 3, 
    name: "Equity", 
    type: "Equity", 
    balance: 80000, 
    subAccounts: ["Owner's Capital", "Retained Earnings"] 
  },
  { 
    id: 4, 
    name: "Income", 
    type: "Income", 
    balance: 75000, 
    subAccounts: ["Sales Revenue", "Service Revenue", "Other Income"] 
  },
  { 
    id: 5, 
    name: "Expenses", 
    type: "Expense", 
    balance: 35000, 
    subAccounts: ["Office Rent", "Utilities", "Marketing", "Salaries"] 
  },
];

const getAccountColor = (type: string) => {
  switch (type) {
    case "Asset": return "bg-success-10 text-success-700";
    case "Liability": return "bg-danger-10 text-danger-500";
    case "Equity": return "bg-info-10 text-info-500";
    case "Income": return "bg-primary-green/10 text-primary-green";
    case "Expense": return "bg-warning-10 text-warning-600";
    default: return "bg-primary-grey/10 text-primary-grey";
  }
};

export default function ChartOfAccountsCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-info-10 rounded-full flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-info-500" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium leading-none">Chart of Accounts</h3>
        </div>
        <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3 flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add Account
        </Button>
      </div>

      {/* Accounts List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {accounts.map((account) => (
          <div key={account.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-primary-black font-medium text-lg leading-tight">{account.name}</h4>
                  <Badge className={`${getAccountColor(account.type)} flex items-center`}>
                    {account.type}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2 mb-3">
                  <DollarSign className="w-4 h-4 text-primary-grey flex-shrink-0" />
                  <span className="text-primary-black font-semibold text-lg">
                    ${account.balance.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {account.subAccounts.map((subAccount, index) => (
                    <span key={index} className="text-primary-grey text-xs bg-white px-2 py-1 rounded-full">
                      {subAccount}
                    </span>
                  ))}
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full p-2 flex items-center justify-center ml-4">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
