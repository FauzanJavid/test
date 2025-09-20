import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { ProfitLossGenerator } from '@/lib/reports/profit-loss';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const year = searchParams.get('year');
    
    if (year) {
      // Generate monthly trends for the year
      const trends = await ProfitLossGenerator.generateMonthlyTrends(parseInt(year));
      return NextResponse.json({
        trends,
        generatedAt: new Date().toISOString(),
      });
    }

    const start = startDate ? new Date(startDate) : new Date(new Date().getFullYear(), 0, 1);
    const end = endDate ? new Date(endDate) : new Date();
    
    const profitLoss = await ProfitLossGenerator.generateProfitLoss(start, end);
    const summary = await ProfitLossGenerator.generateSummary(start, end);

    return NextResponse.json({
      profitLoss,
      summary,
      period: {
        startDate: start.toISOString(),
        endDate: end.toISOString(),
      },
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating profit & loss statement:', error);
    return NextResponse.json(
      { error: 'Failed to generate profit & loss statement' },
      { status: 500 }
    );
  }
}
