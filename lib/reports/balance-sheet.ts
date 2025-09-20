import { db } from '@/lib/db';
import { chartOfAccounts, transactions } from '@/lib/db/schema';
import { eq, and, gte, lte, sum } from 'drizzle-orm';

export interface BalanceSheetData {
  assets: {
    current: AccountBalance[];
    fixed: AccountBalance[];
    total: number;
  };
  liabilities: {
    current: AccountBalance[];
    longTerm: AccountBalance[];
    total: number;
  };
  equity: {
    accounts: AccountBalance[];
    total: number;
  };
  totalLiabilitiesAndEquity: number;
  isBalanced: boolean;
}

export interface AccountBalance {
  id: number;
  code: string;
  name: string;
  balance: number;
  type: string;
}

export class BalanceSheetGenerator {
  /**
   * Generate balance sheet for a specific date
   */
  static async generateBalanceSheet(asOfDate: Date): Promise<BalanceSheetData> {
    // Get all accounts
    const accounts = await db.select().from(chartOfAccounts);
    
    // Calculate balances for each account
    const accountBalances = await Promise.all(
      accounts.map(async (account) => {
        const balance = await this.calculateAccountBalance(account.id, asOfDate);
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
    const assets = accountBalances.filter(acc => acc.type === 'ASSET');
    const liabilities = accountBalances.filter(acc => acc.type === 'LIABILITY');
    const equity = accountBalances.filter(acc => acc.type === 'EQUITY');

    // Separate current and fixed assets
    const currentAssets = assets.filter(acc => 
      ['Cash', 'Bank', 'Accounts Receivable', 'Inventory', 'Prepaid Expenses'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const fixedAssets = assets.filter(acc => 
      ['Equipment', 'Furniture', 'Building', 'Land', 'Vehicles'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );

    // Separate current and long-term liabilities
    const currentLiabilities = liabilities.filter(acc => 
      ['Accounts Payable', 'Accrued Expenses', 'Short-term Loans'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const longTermLiabilities = liabilities.filter(acc => 
      ['Long-term Loans', 'Bonds Payable', 'Mortgage Payable'].some(
        keyword => acc.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );

    // Calculate totals
    const totalAssets = assets.reduce((sum, acc) => sum + acc.balance, 0);
    const totalLiabilities = liabilities.reduce((sum, acc) => sum + acc.balance, 0);
    const totalEquity = equity.reduce((sum, acc) => sum + acc.balance, 0);
    const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;

    return {
      assets: {
        current: currentAssets,
        fixed: fixedAssets,
        total: totalAssets,
      },
      liabilities: {
        current: currentLiabilities,
        longTerm: longTermLiabilities,
        total: totalLiabilities,
      },
      equity: {
        accounts: equity,
        total: totalEquity,
      },
      totalLiabilitiesAndEquity,
      isBalanced: Math.abs(totalAssets - totalLiabilitiesAndEquity) < 0.01,
    };
  }

  /**
   * Calculate balance for a specific account
   */
  private static async calculateAccountBalance(
    accountId: number,
    asOfDate: Date
  ): Promise<number> {
    // Get all transactions for this account up to the specified date
    const accountTransactions = await db
      .select()
      .from(transactions)
      .where(
        and(
          eq(transactions.accountId, accountId),
          lte(transactions.date, asOfDate)
        )
      );

    // Calculate balance based on transaction types
    let balance = 0;
    for (const transaction of accountTransactions) {
      switch (transaction.type) {
        case 'PURCHASE':
        case 'EXPENSE':
          balance -= Number(transaction.amount);
          break;
        case 'SALES':
        case 'INCOME':
          balance += Number(transaction.amount);
          break;
        case 'PAYMENT':
          balance -= Number(transaction.amount);
          break;
        case 'RECEIPT':
          balance += Number(transaction.amount);
          break;
        case 'JOURNAL':
          // Journal entries can be positive or negative
          balance += Number(transaction.amount);
          break;
      }
    }

    return Number(balance.toFixed(2));
  }

  /**
   * Generate balance sheet summary
   */
  static async generateSummary(asOfDate: Date): Promise<{
    totalAssets: number;
    totalLiabilities: number;
    totalEquity: number;
    workingCapital: number;
    debtToEquityRatio: number;
  }> {
    const balanceSheet = await this.generateBalanceSheet(asOfDate);
    
    const currentAssets = balanceSheet.assets.current.reduce((sum, acc) => sum + acc.balance, 0);
    const currentLiabilities = balanceSheet.liabilities.current.reduce((sum, acc) => sum + acc.balance, 0);
    const workingCapital = currentAssets - currentLiabilities;
    
    const debtToEquityRatio = balanceSheet.liabilities.total / balanceSheet.equity.total;

    return {
      totalAssets: balanceSheet.assets.total,
      totalLiabilities: balanceSheet.liabilities.total,
      totalEquity: balanceSheet.equity.total,
      workingCapital: Number(workingCapital.toFixed(2)),
      debtToEquityRatio: Number(debtToEquityRatio.toFixed(2)),
    };
  }
}
