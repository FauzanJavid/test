"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Package, 
  Calculator, 
  BookOpen, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  FileText,
  CreditCard
} from "lucide-react";

const kpiData = [
  {
    title: "Total Revenue",
    value: "₹2,45,000",
    change: "+12.5%",
    trend: "up",
    icon: TrendingUp,
    color: "text-green-600"
  },
  {
    title: "Total Expenses",
    value: "₹1,89,000",
    change: "+8.2%",
    trend: "up",
    icon: TrendingDown,
    color: "text-red-600"
  },
  {
    title: "Net Profit",
    value: "₹56,000",
    change: "+15.3%",
    trend: "up",
    icon: DollarSign,
    color: "text-green-600"
  },
  {
    title: "Active Customers",
    value: "127",
    change: "+5.2%",
    trend: "up",
    icon: Users,
    color: "text-blue-600"
  }
];

const recentActivities = [
  {
    type: "invoice",
    description: "Invoice #INV-001 created for ABC Corp",
    amount: "₹15,000",
    time: "2 hours ago",
    icon: FileText,
    color: "bg-blue-100 text-blue-600"
  },
  {
    type: "payment",
    description: "Payment received from XYZ Suppliers",
    amount: "₹8,500",
    time: "4 hours ago",
    icon: CreditCard,
    color: "bg-green-100 text-green-600"
  },
  {
    type: "order",
    description: "New purchase order #PO-003 created",
    amount: "₹12,000",
    time: "6 hours ago",
    icon: ShoppingCart,
    color: "bg-orange-100 text-orange-600"
  },
  {
    type: "product",
    description: "New product 'Office Chair' added",
    amount: "₹299",
    time: "1 day ago",
    icon: Package,
    color: "bg-purple-100 text-purple-600"
  }
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {kpi.title}
              </CardTitle>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center space-x-2 mt-1">
                <Badge 
                  variant={kpi.trend === "up" ? "default" : "destructive"}
                  className="text-xs"
                >
                  {kpi.change}
                </Badge>
                <span className="text-xs text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span>Master Data</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Contacts</span>
              <span className="font-semibold">127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Products</span>
              <span className="font-semibold">89</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Tax Configurations</span>
              <span className="font-semibold">5</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Chart of Accounts</span>
              <span className="font-semibold">45</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5 text-orange-600" />
              <span>Transactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending Orders</span>
              <Badge variant="outline">12</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Overdue Invoices</span>
              <Badge variant="destructive">3</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">This Month's Sales</span>
              <span className="font-semibold text-green-600">₹45,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">This Month's Purchases</span>
              <span className="font-semibold text-red-600">₹32,000</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-purple-600" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`p-2 rounded-full ${activity.color}`}>
                  <activity.icon className="h-3 w-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">
                    {activity.description}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">{activity.time}</span>
                    <span className="text-xs font-medium">{activity.amount}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
