import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { BalanceSheetGenerator } from '@/lib/reports/balance-sheet';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const asOfDate = searchParams.get('asOfDate');
    
    const date = asOfDate ? new Date(asOfDate) : new Date();
    
    const balanceSheet = await BalanceSheetGenerator.generateBalanceSheet(date);
    const summary = await BalanceSheetGenerator.generateSummary(date);

    return NextResponse.json({
      balanceSheet,
      summary,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating balance sheet:', error);
    return NextResponse.json(
      { error: 'Failed to generate balance sheet' },
      { status: 500 }
    );
  }
}
