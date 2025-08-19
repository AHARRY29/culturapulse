import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const startTime = Date.now();
    
    // Version simplifiée pour diagnostic
    const healthData = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '2.0.0',
      environment: process.env.NODE_ENV || 'development',
      responseTime: Date.now() - startTime,
      message: 'Health endpoint working'
    };

    return NextResponse.json(healthData, { status: 200 });

  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json({
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

// Endpoint de santé simple pour les load balancers
export async function HEAD(request: NextRequest) {
  return new Response(null, { status: 200 });
}
