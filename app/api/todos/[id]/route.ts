import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '../../../../lib/db';
import { updateTodoSchema, idSchema } from '../../../../lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const resolvedParams = await params;
    const id = idSchema.parse(resolvedParams.id);

    const todo = await prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      return NextResponse.json(
        { error: { message: 'Todo not found', code: 'NOT_FOUND' }, success: false },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: todo, success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { message: 'Validation error', code: 'VALIDATION_ERROR', details: error.issues }, success: false },
        { status: 400 }
      );
    }

    console.error('Error fetching todo:', error);
    return NextResponse.json(
      { error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }, success: false },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const resolvedParams = await params;
    const id = idSchema.parse(resolvedParams.id);

    const body = await request.json();
    const validatedData = updateTodoSchema.parse(body);

    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json({ data: updatedTodo, success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: { message: 'Invalid JSON in request body', code: 'INVALID_JSON' }, success: false },
        { status: 400 }
      );
    }

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { message: 'Validation error', code: 'VALIDATION_ERROR', details: error.issues }, success: false },
        { status: 400 }
      );
    }

    // Handle Prisma P2025 (record not found) — eliminates TOCTOU race
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json(
        { error: { message: 'Todo not found', code: 'NOT_FOUND' }, success: false },
        { status: 404 }
      );
    }

    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }, success: false },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const resolvedParams = await params;
    const id = idSchema.parse(resolvedParams.id);

    await prisma.todo.delete({ where: { id } });

    return NextResponse.json(
      { data: { message: 'Todo deleted successfully' }, success: true },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { message: 'Validation error', code: 'VALIDATION_ERROR', details: error.issues }, success: false },
        { status: 400 }
      );
    }

    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json(
        { error: { message: 'Todo not found', code: 'NOT_FOUND' }, success: false },
        { status: 404 }
      );
    }

    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }, success: false },
      { status: 500 }
    );
  }
}
