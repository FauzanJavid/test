"use client";

import { Calculator, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const taxes = [
  { id: 1, name: "GST", type: "Goods & Services Tax", rate: 18, description: "Standard GST rate" },
  { id: 2, name: "CGST", type: "Central GST", rate: 9, description: "Central component of GST" },
  { id: 3, name: "SGST", type: "State GST", rate: 9, description: "State component of GST" },
  { id: 4, name: "IGST", type: "Integrated GST", rate: 18, description: "Inter-state GST" },
  { id: 5, name: "TDS", type: "Tax Deducted at Source", rate: 10, description: "Tax deduction on payments" },
];

export default function TaxesCard() {
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-warning-10 rounded-full flex items-center justify-center">
            <Calculator className="w-6 h-6 text-warning-600" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium leading-none">Taxes</h3>
        </div>
        <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3 flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add Tax
        </Button>
      </div>

      {/* Tax Configuration Info */}
      <div className="bg-info-10 rounded-2xl p-4 mb-6">
        <div className="flex items-start space-x-2">
          <span className="text-info-500 text-sm">💡</span>
          <p className="text-info-500 text-sm leading-relaxed">
            Configure tax types and rates for accurate calculations across all transactions
          </p>
        </div>
      </div>

      {/* Taxes List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {taxes.map((tax) => (
          <div key={tax.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-primary-black font-medium text-lg leading-tight">{tax.name}</h4>
                  <Badge 
                    variant="outline" 
                    className="bg-primary-green/10 text-primary-green border-primary-green/20 flex items-center"
                  >
                    {tax.rate}%
                  </Badge>
                </div>
                <p className="text-primary-grey text-sm mb-1 leading-relaxed">{tax.type}</p>
                <p className="text-primary-grey text-xs leading-relaxed">{tax.description}</p>
              </div>
              <div className="flex space-x-2 ml-4">
                <Button variant="outline" size="sm" className="rounded-full p-2 flex items-center justify-center">
                  <Edit className="w-3 h-3" />
                </Button>
                <Button variant="outline" size="sm" className="rounded-full p-2 text-danger-500 hover:text-danger-600 flex items-center justify-center">
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
