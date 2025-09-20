"use client";

import { FileBarChart, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const balanceSheetData = {
  assets: {
    current: [
      { name: "Cash", amount: 25000 },
      { name: "Bank", amount: 45000 },
      { name: "Accounts Receivable", amount: 18000 },
      { name: "Inventory", amount: 32000 }
    ],
    fixed: [
      { name: "Equipment", amount: 15000 },
      { name: "Furniture", amount: 8000 },
      { name: "Vehicles", amount: 25000 }
    ]
  },
  liabilities: {
    current: [
      { name: "Accounts Payable", amount: 12000 },
      { name: "Accrued Expenses", amount: 5000 },
      { name: "Short-term Loans", amount: 8000 }
    ],
    longTerm: [
      { name: "Long-term Loans", amount: 20000 },
      { name: "Mortgage", amount: 15000 }
    ]
  },
  equity: [
    { name: "Owner's Capital", amount: 75000 },
    { name: "Retained Earnings", amount: 25000 }
  ]
};

const totalAssets = 130000;
const totalLiabilities = 60000;
const totalEquity = 100000;

export default function BalanceSheetCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-success-10 rounded-full">
            <FileBarChart className="w-6 h-6 text-success-700" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Balance Sheet</h3>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-success-10 rounded-2xl p-4 text-center">
          <p className="text-success-700 text-sm font-medium">Total Assets</p>
          <p className="text-success-700 font-semibold text-xl">${totalAssets.toLocaleString()}</p>
        </div>
        <div className="bg-danger-10 rounded-2xl p-4 text-center">
          <p className="text-danger-500 text-sm font-medium">Total Liabilities</p>
          <p className="text-danger-500 font-semibold text-xl">${totalLiabilities.toLocaleString()}</p>
        </div>
        <div className="bg-info-10 rounded-2xl p-4 text-center">
          <p className="text-info-500 text-sm font-medium">Total Equity</p>
          <p className="text-info-500 font-semibold text-xl">${totalEquity.toLocaleString()}</p>
        </div>
      </div>

      {/* Balance Sheet Details */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-4">
          {/* Assets */}
          <div className="bg-primary-bg rounded-2xl p-4">
            <h4 className="text-primary-black font-semibold text-lg mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-success-700" />
              Assets
            </h4>
            <div className="space-y-2">
              <div className="pl-4">
                <p className="text-primary-grey text-sm font-medium">Current Assets</p>
                {balanceSheetData.assets.current.map((asset, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="text-primary-black text-sm">{asset.name}</span>
                    <span className="text-primary-black font-medium">${asset.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="pl-4">
                <p className="text-primary-grey text-sm font-medium">Fixed Assets</p>
                {balanceSheetData.assets.fixed.map((asset, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="text-primary-black text-sm">{asset.name}</span>
                    <span className="text-primary-black font-medium">${asset.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Liabilities & Equity */}
          <div className="bg-primary-bg rounded-2xl p-4">
            <h4 className="text-primary-black font-semibold text-lg mb-3 flex items-center">
              <TrendingDown className="w-4 h-4 mr-2 text-danger-500" />
              Liabilities & Equity
            </h4>
            <div className="space-y-2">
              <div className="pl-4">
                <p className="text-primary-grey text-sm font-medium">Current Liabilities</p>
                {balanceSheetData.liabilities.current.map((liability, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="text-primary-black text-sm">{liability.name}</span>
                    <span className="text-primary-black font-medium">${liability.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="pl-4">
                <p className="text-primary-grey text-sm font-medium">Long-term Liabilities</p>
                {balanceSheetData.liabilities.longTerm.map((liability, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="text-primary-black text-sm">{liability.name}</span>
                    <span className="text-primary-black font-medium">${liability.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="pl-4">
                <p className="text-primary-grey text-sm font-medium">Equity</p>
                {balanceSheetData.equity.map((equity, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="text-primary-black text-sm">{equity.name}</span>
                    <span className="text-primary-black font-medium">${equity.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
