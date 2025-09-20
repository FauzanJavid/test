import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { db } from '@/lib/db';
import { chartOfAccounts } from '@/lib/db/schema';
import { z } from 'zod';
import { desc, eq, like } from 'drizzle-orm';

const accountSchema = z.object({
  code: z.string().min(2, 'Account code must be at least 2 characters'),
  name: z.string().min(2, 'Account name must be at least 2 characters'),
  type: z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'INCOME', 'EXPENSE']),
  parentId: z.number().optional(),
  balance: z.coerce.number().default(0),
});

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || '';

    const offset = (page - 1) * limit;

    let query = db.select().from(chartOfAccounts);

    if (search) {
      query = query.where(
        like(chartOfAccounts.name, `%${search}%`)
      );
    }

    if (type) {
      query = query.where(eq(chartOfAccounts.type, type as any));
    }

    const allAccounts = await query
      .orderBy(desc(chartOfAccounts.createdAt))
      .limit(limit)
      .offset(offset);

    const totalCount = await db.select({ count: chartOfAccounts.id }).from(chartOfAccounts);

    return NextResponse.json({
      data: allAccounts,
      pagination: {
        page,
        limit,
        total: totalCount.length,
        pages: Math.ceil(totalCount.length / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching accounts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch accounts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = accountSchema.parse(body);

    const newAccount = await db
      .insert(chartOfAccounts)
      .values(validatedData)
      .returning();

    return NextResponse.json(newAccount[0], { status: 201 });
  } catch (error) {
    console.error('Error creating account:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
