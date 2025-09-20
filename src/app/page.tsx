"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout"
import DashboardOverview from "@/components/DashboardOverview"
import ContactsCard from "@/components/ContactsCard"
import ProductsCard from "@/components/ProductsCard"
import TaxesCard from "@/components/TaxesCard"
import ChartOfAccountsCard from "@/components/ChartOfAccountsCard"
import PurchaseOrdersCard from "@/components/PurchaseOrdersCard"
import SalesOrdersCard from "@/components/SalesOrdersCard"
import PaymentRecordingCard from "@/components/PaymentRecordingCard"
import BalanceSheetCard from "@/components/BalanceSheetCard"
import ProfitLossCard from "@/components/ProfitLossCard"
import StockStatementCard from "@/components/StockStatementCard"

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) router.push("/signin");
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-primary-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-green mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Will redirect to signin
  }
  return (
    <DashboardLayout>
      <div className="space-y-8 w-full overflow-x-hidden">
        {/* Dashboard Overview */}
        <div className="w-full">
          <DashboardOverview />
        </div>

        {/* Master Data Management Section */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-primary-black">Master Data Management</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
            <div className="w-full">
              <ContactsCard />
            </div>
            <div className="w-full">
              <ProductsCard />
            </div>
            <div className="w-full">
              <TaxesCard />
            </div>
            <div className="w-full">
              <ChartOfAccountsCard />
            </div>
          </div>
        </div>

        {/* Transaction Management Section */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-primary-black">Transaction Management</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
            <div className="w-full">
              <PurchaseOrdersCard />
            </div>
            <div className="w-full">
              <SalesOrdersCard />
            </div>
            <div className="w-full">
              <PaymentRecordingCard />
            </div>
          </div>
        </div>

        {/* Financial Reports Section */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-primary-black">Financial Reports</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
            <div className="w-full">
              <BalanceSheetCard />
            </div>
            <div className="w-full">
              <ProfitLossCard />
            </div>
            <div className="w-full">
              <StockStatementCard />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
