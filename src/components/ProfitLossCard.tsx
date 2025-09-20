"use client";

import { TrendingUp, Download, Calendar, DollarSign, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const profitLossData = {
  revenue: [
    { name: "Sales Revenue", amount: 75000, growth: 12.5 },
    { name: "Service Revenue", amount: 25000, growth: 8.3 },
    { name: "Other Income", amount: 5000, growth: -2.1 }
  ],
  expenses: [
    { name: "Cost of Goods Sold", amount: 35000, growth: 5.2 },
    { name: "Office Rent", amount: 8000, growth: 0 },
    { name: "Utilities", amount: 2000, growth: 15.0 },
    { name: "Marketing", amount: 5000, growth: 25.0 },
    { name: "Salaries", amount: 20000, growth: 10.0 },
    { name: "Other Expenses", amount: 3000, growth: -5.0 }
  ]
};

const totalRevenue = 105000;
const totalExpenses = 73000;
const netProfit = totalRevenue - totalExpenses;
const profitMargin = (netProfit / totalRevenue) * 100;

export default function ProfitLossCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary-green/10 rounded-full">
            <TrendingUp className="w-6 h-6 text-primary-green" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium">Profit & Loss</h3>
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

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-success-10 rounded-2xl p-4 text-center">
          <p className="text-success-700 text-sm font-medium">Total Revenue</p>
          <p className="text-success-700 font-semibold text-xl">${totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-danger-10 rounded-2xl p-4 text-center">
          <p className="text-danger-500 text-sm font-medium">Total Expenses</p>
          <p className="text-danger-500 font-semibold text-xl">${totalExpenses.toLocaleString()}</p>
        </div>
        <div className={`rounded-2xl p-4 text-center ${netProfit >= 0 ? 'bg-success-10' : 'bg-danger-10'}`}>
          <p className={`text-sm font-medium ${netProfit >= 0 ? 'text-success-700' : 'text-danger-500'}`}>
            Net Profit
          </p>
          <p className={`font-semibold text-xl ${netProfit >= 0 ? 'text-success-700' : 'text-danger-500'}`}>
            ${netProfit.toLocaleString()}
          </p>
          <Badge className={`mt-1 ${netProfit >= 0 ? 'bg-success-10 text-success-700' : 'bg-danger-10 text-danger-500'}`}>
            <Percent className="w-3 h-3 mr-1" />
            {profitMargin.toFixed(1)}%
          </Badge>
        </div>
      </div>

      {/* P&L Details */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-4">
          {/* Revenue */}
          <div className="bg-primary-bg rounded-2xl p-4">
            <h4 className="text-primary-black font-semibold text-lg mb-3 flex items-center">
              <DollarSign className="w-4 h-4 mr-2 text-success-700" />
              Revenue
            </h4>
            <div className="space-y-2">
              {profitLossData.revenue.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <span className="text-primary-black text-sm font-medium">{item.name}</span>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          item.growth >= 0 
                            ? 'bg-success-10 text-success-700 border-success-700/20' 
                            : 'bg-danger-10 text-danger-500 border-danger-500/20'
                        }`}
                      >
                        {item.growth >= 0 ? '+' : ''}{item.growth}%
                      </Badge>
                    </div>
                  </div>
                  <span className="text-primary-black font-semibold">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Expenses */}
          <div className="bg-primary-bg rounded-2xl p-4">
            <h4 className="text-primary-black font-semibold text-lg mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-danger-500" />
              Expenses
            </h4>
            <div className="space-y-2">
              {profitLossData.expenses.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <span className="text-primary-black text-sm font-medium">{item.name}</span>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          item.growth >= 0 
                            ? 'bg-danger-10 text-danger-500 border-danger-500/20' 
                            : 'bg-success-10 text-success-700 border-success-700/20'
                        }`}
                      >
                        {item.growth >= 0 ? '+' : ''}{item.growth}%
                      </Badge>
                    </div>
                  </div>
                  <span className="text-primary-black font-semibold">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
