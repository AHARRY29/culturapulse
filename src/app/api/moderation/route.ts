import { NextRequest, NextResponse } from 'next/server';
import { moderationService } from '@/lib/services/moderation-service';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      );
    }

    const { content, type = 'post' } = await request.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Contenu requis' },
        { status: 400 }
      );
    }

    const result = await moderationService.moderateContent(
      content,
      session.user.id,
      type
    );

    return NextResponse.json({
      success: true,
      moderation: result
    });

  } catch (error) {
    console.error('Erreur API modération:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      );
    }

    const userStatus = await moderationService.moderateUser(session.user.id);

    return NextResponse.json({
      success: true,
      userStatus
    });

  } catch (error) {
    console.error('Erreur API modération utilisateur:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
