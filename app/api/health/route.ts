import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';

export async function GET() {
  try {
    await prisma.todo.count();
    return NextResponse.json(
      {
        data: { status: 'ok', timestamp: new Date().toISOString() },
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      {
        error: { message: 'Database connection failed', code: 'HEALTH_CHECK_FAILED' },
        success: false,
      },
      { status: 503 }
    );
  }
}
