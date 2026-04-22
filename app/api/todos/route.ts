import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma, generateId } from '../../../lib/db';
import { createTodoSchema, querySchema } from '../../../lib/validation';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = querySchema.parse({
      sortBy: searchParams.get('sortBy') || 'createdAt',
      order: searchParams.get('order') || 'desc',
    });

    const todos = await prisma.todo.findMany({
      orderBy: {
        [query.sortBy]: query.order,
      },
    });

    return NextResponse.json({ data: todos, success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: { message: 'Validation error', code: 'VALIDATION_ERROR', details: error.issues },
          success: false,
        },
        { status: 400 }
      );
    }

    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }, success: false },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createTodoSchema.parse(body);

    const todo = await prisma.todo.create({
      data: { id: generateId(), title: validatedData.title },
    });

    return NextResponse.json({ data: todo, success: true }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: { message: 'Invalid JSON in request body', code: 'INVALID_JSON' }, success: false },
        { status: 400 }
      );
    }

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: { message: 'Validation error', code: 'VALIDATION_ERROR', details: error.issues },
          success: false,
        },
        { status: 400 }
      );
    }

    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }, success: false },
      { status: 500 }
    );
  }
}
