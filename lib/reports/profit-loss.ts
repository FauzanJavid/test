import { db } from '@/lib/db';
import { chartOfAccounts, transactions } from '@/lib/db/schema';
import { eq, and, gte, lte } from 'drizzle-orm';

export interface ProfitLossData {
  revenue: {
    sales: AccountBalance[];
    otherIncome: AccountBalance[];
    total: number;
  };
  expenses: {
    costOfGoodsSold: AccountBalance[];
    operatingExpenses: AccountBalance[];
    otherExpenses: AccountBalance[];
    total: number;
  };
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
  grossProfitMargin: number;
  operatingProfitMargin: number;
  netProfitMargin: number;
}

export interface AccountBalance {
  id: number;
  code: string;
  name: string;
  balance: number;
  type: string;
}

export class ProfitLossGenerator {
  /**
   * Generate P&L statement for a date range
   */
  static async generateProfitLoss(
    startDate: Date,
    endDate: Date
  ): Promise<ProfitLossData> {
    // Get all income and expense accounts
    const accounts = await db.select().from(chartOfAccounts);
    
    // Calculate balances for each account within the date range
    const accountBalances = await Promise.all(
      accounts.map(async (account) => {
        const balance = await this.calculateAccountBalance(
          account.id,
          startDate,
          endDate
        );
        return {
          id: account.id,
          code: account.code,
          name: account.name,
          balance,
          type: account.type,
        };
      })
    );

    // Categorize accounts
    const incomeAccounts = accountBalances.filter(acc => acc.type === 'INCOME');
    const expenseAccounts = accountBalances.filter(acc => acc.type === 'EXPENSE');

    // Separate revenue streams
    const sales = incomeAccounts.filter(acc => 
      ['Sales', 'Revenue', 'Service Income'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const otherIncome = incomeAccounts.filter(acc => 
      ['Interest', 'Dividend', 'Other Income'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );

    // Separate expense categories
    const costOfGoodsSold = expenseAccounts.filter(acc => 
      ['Cost of Goods Sold', 'Direct Materials', 'Direct Labor', 'Manufacturing Overhead'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const operatingExpenses = expenseAccounts.filter(acc => 
      ['Rent', 'Utilities', 'Salaries', 'Marketing', 'Administrative', 'Office'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const otherExpenses = expenseAccounts.filter(acc => 
      !costOfGoodsSold.includes(acc) && !operatingExpenses.includes(acc)
    );

    // Calculate totals
    const totalRevenue = incomeAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalExpenses = expenseAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalCOGS = costOfGoodsSold.reduce((sum, acc) => sum + acc.balance, 0);
    const totalOperatingExpenses = operatingExpenses.reduce((sum, acc) => sum + acc.balance, 0);

    // Calculate profit metrics
    const grossProfit = totalRevenue - totalCOGS;
    const operatingProfit = grossProfit - totalOperatingExpenses;
    const netProfit = totalRevenue - totalExpenses;

    // Calculate margins
    const grossProfitMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;
    const operatingProfitMargin = totalRevenue > 0 ? (operatingProfit / totalRevenue) * 100 : 0;
    const netProfitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    return {
      revenue: {
        sales,
        otherIncome,
        total: totalRevenue,
      },
      expenses: {
        costOfGoodsSold,
        operatingExpenses,
        otherExpenses,
        total: totalExpenses,
      },
      grossProfit: Number(grossProfit.toFixed(2)),
      operatingProfit: Number(operatingProfit.toFixed(2)),
      netProfit: Number(netProfit.toFixed(2)),
      grossProfitMargin: Number(grossProfitMargin.toFixed(2)),
      operatingProfitMargin: Number(operatingProfitMargin.toFixed(2)),
      netProfitMargin: Number(netProfitMargin.toFixed(2)),
    };
  }

  /**
   * Calculate balance for a specific account within date range
   */
  private static async calculateAccountBalance(
    accountId: number,
    startDate: Date,
    endDate: Date
  ): Promise<number> {
    // Get all transactions for this account within the date range
    const accountTransactions = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.accountId, accountId),
          gte(transactions.date, startDate),
          lte(transactions.date, endDate)
        )
      );

    // Calculate balance based on transaction types
    let balance = 0;
    for (const transaction of accountTransactions) {
      switch (transaction.type) {
        case 'SALES':
        case 'INCOME':
        case 'RECEIPT':
          balance += Number(transaction.amount);
          break;
        case 'PURCHASE':
        case 'EXPENSE':
        case 'PAYMENT':
          balance += Number(transaction.amount);
          break;
        case 'JOURNAL':
          balance += Number(transaction.amount);
          break;
      }
    }

    return Number(balance.toFixed(2));
  }

  /**
   * Generate P&L summary with key metrics
   */
  static async generateSummary(
    startDate: Date,
    endDate: Date
  ): Promise<{
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    grossProfitMargin: number;
    netProfitMargin: number;
    expenseRatio: number;
  }> {
    const pnl = await this.generateProfitLoss(startDate, endDate);
    
    const expenseRatio = pnl.revenue.total > 0 ? 
      (pnl.expenses.total / pnl.revenue.total) * 100 : 0;

    return {
      totalRevenue: pnl.revenue.total,
      totalExpenses: pnl.expenses.total,
      netProfit: pnl.netProfit,
      grossProfitMargin: pnl.grossProfitMargin,
      netProfitMargin: pnl.netProfitMargin,
      expenseRatio: Number(expenseRatio.toFixed(2)),
    };
  }

  /**
   * Generate monthly P&L trends
   */
  static async generateMonthlyTrends(
    year: number
  ): Promise<Array<{
    month: string;
    revenue: number;
    expenses: number;
    netProfit: number;
  }>> {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const trends = await Promise.all(
      months.map(async (month, index) => {
        const startDate = new Date(year, index, 1);
        const endDate = new Date(year, index + 1, 0);
        
        const summary = await this.generateSummary(startDate, endDate);
        
        return {
          month,
          revenue: summary.totalRevenue,
          expenses: summary.totalExpenses,
          netProfit: summary.netProfit,
        };
      })
    );

    return trends;
  }
}
