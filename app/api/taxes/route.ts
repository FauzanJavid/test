import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { db } from '@/lib/db';
import { taxes } from '@/lib/db/schema';
import { z } from 'zod';
import { desc, like } from 'drizzle-orm';

const taxSchema = z.object({
  name: z.string().min(2, 'Tax name must be at least 2 characters'),
  type: z.string().min(2, 'Tax type must be at least 2 characters'),
  rate: z.coerce.number().min(0, 'Tax rate must be non-negative').max(100, 'Tax rate cannot exceed 100%'),
  description: z.string().optional().or(z.literal('')),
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

    const offset = (page - 1) * limit;

    let query = db.select().from(taxes);

    if (search) {
      query = query.where(
        like(taxes.name, `%${search}%`)
      );
    }

    const allTaxes = await query
      .orderBy(desc(taxes.createdAt))
      .limit(limit)
      .offset(offset);

    const totalCount = await db.select({ count: taxes.id }).from(taxes);

    return NextResponse.json({
      data: allTaxes,
      pagination: {
        page,
        limit,
        total: totalCount.length,
        pages: Math.ceil(totalCount.length / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching taxes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch taxes' },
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
    const validatedData = taxSchema.parse(body);

    const newTax = await db
      .insert(taxes)
      .values(validatedData)
      .returning();

    return NextResponse.json(newTax[0], { status: 201 });
  } catch (error) {
    console.error('Error creating tax:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create tax' },
      { status: 500 }
    );
  }
}
