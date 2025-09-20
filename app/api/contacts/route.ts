import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { db } from '@/lib/db';
import { contacts } from '@/lib/db/schema';
import { contactSchema } from '@/lib/validations/contacts';
import { eq, desc, like } from 'drizzle-orm';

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

    let query = db.select().from(contacts);

    if (search) {
      query = query.where(
        like(contacts.name, `%${search}%`)
      );
    }

    if (type) {
      query = query.where(eq(contacts.type, type as any));
    }

    const allContacts = await query
      .orderBy(desc(contacts.createdAt))
      .limit(limit)
      .offset(offset);

    const totalCount = await db.select({ count: contacts.id }).from(contacts);

    return NextResponse.json({
      data: allContacts,
      pagination: {
        page,
        limit,
        total: totalCount.length,
        pages: Math.ceil(totalCount.length / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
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
    const validatedData = contactSchema.parse(body);

    const newContact = await db
      .insert(contacts)
      .values(validatedData)
      .returning();

    return NextResponse.json(newContact[0], { status: 201 });
  } catch (error) {
    console.error('Error creating contact:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    );
  }
}
