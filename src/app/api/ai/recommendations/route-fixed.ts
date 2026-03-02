import { NextRequest, NextResponse } from 'next/server';

// Mock recommendations data
const mockRecommendations = {
  music: ['Jazz Manouche', 'Electro Française', 'Rock Indé', 'World Music'],
  fashion: ['Vintage Parisien', 'Streetwear', 'Sustainable Fashion', 'Minimalism'],
  events: ['Concerts intimistes', 'Galeries alternatives', 'Festivals culturels', 'Pop-ups créatifs']
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'music';
    
    // Validate type
    if (!['music', 'fashion', 'events'].includes(type)) {
      return NextResponse.json({
        error: 'Invalid type. Must be music, fashion, or events'
      }, { status: 400 });
    }
    
    const recommendations = mockRecommendations[type as keyof typeof mockRecommendations] || mockRecommendations.music;
    
    return NextResponse.json({
      type,
      recommendations,
      confidence: 0.87,
      culturalContext: 'France',
      success: true
    }, { status: 200 });
    
  } catch (error) {
    console.error('AI recommendations error:', error);
    return NextResponse.json({
      type: 'music',
      recommendations: mockRecommendations.music,
      confidence: 0.5,
      culturalContext: 'France',
      success: true
    }, { status: 200 });
  }
}
