import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      message: 'pong',
      timestamp: new Date().toISOString(),
      status: 'ok',
      latency: Math.random() * 10
    }, { status: 200 });
  } catch (error) {
    console.error('Ping error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
