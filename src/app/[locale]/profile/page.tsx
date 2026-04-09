import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-helper';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { User, MapPin, Music, Shirt, Users, Calendar, Star, Edit2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Mon Profil | Worldwide Cultural Heritage',
};

interface Props {
  params: { locale: string };
}

export default async function ProfilePage({ params: { locale } }: Props) {
  const session = await getServerSession(authOptions as any) as any;

  if (!session?.user?.id) {
    redirect(`/${locale}/auth/login`);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      feedPosts: {
        orderBy: { createdAt: 'desc' },
        take: 6,
      },
    },
  }) as any;

  if (!user) {
    redirect(`/${locale}/auth/login`);
  }

  const interests = user.interests ? JSON.parse(user.interests) : [];
  const musicGenres = user.musicGenres ? JSON.parse(user.musicGenres) : [];
  const fashionStyles = user.fashionStyles ? JSON.parse(user.fashionStyles) : [];

  const joinDate = new Date(user.createdAt).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-charbon pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Cover / Banner */}
        <div className="h-40 rounded-2xl bg-gradient-to-r from-purple-900 via-neon/30 to-teal-900 mb-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format')] bg-cover bg-center opacity-20" />
        </div>

        {/* Profile card */}
        <div className="bg-secondaire rounded-2xl border border-white/5 px-8 py-6 -mt-8 relative z-10 mb-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Avatar */}
            <div className="relative -mt-16 shrink-0">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.image}
                  alt={user.name || ''}
                  className="w-24 h-24 rounded-2xl border-4 border-charbon object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl border-4 border-charbon bg-gradient-to-br from-neon/30 to-purple-600/30 flex items-center justify-center">
                  <User className="w-10 h-10 text-neon/60" />
                </div>
              )}
              {user.subscriptionTier && user.subscriptionTier !== 'Free' && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-neon to-teal-400 text-charbon text-xs font-bold px-2 py-0.5 rounded-full">
                  VIP
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 mt-2 sm:mt-0">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white">{user.name || 'Anonyme'}</h1>
                  <p className="text-pur/50 text-sm">{user.email}</p>
                </div>
                <Link
                  href={`/${locale}/profile/edit`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-neon/30 text-pur/70 hover:text-neon text-sm transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  Modifier
                </Link>
              </div>

              {user.bio && (
                <p className="mt-3 text-pur/80 text-sm leading-relaxed">{user.bio}</p>
              )}

              <div className="flex flex-wrap gap-4 mt-4 text-sm text-pur/50">
                {user.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {user.location}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Membre depuis {joinDate}
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{user.followersCount}</div>
              <div className="text-xs text-pur/50 mt-0.5">Abonnés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{user.followingCount}</div>
              <div className="text-xs text-pur/50 mt-0.5">Abonnements</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{user.feedPosts?.length ?? 0}</div>
              <div className="text-xs text-pur/50 mt-0.5">Publications</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column — preferences */}
          <div className="space-y-4">
            {/* Music genres */}
            {musicGenres.length > 0 && (
              <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                  <Music className="w-4 h-4 text-neon" />
                  Genres musicaux
                </h2>
                <div className="flex flex-wrap gap-2">
                  {musicGenres.map((g: string) => (
                    <span key={g} className="px-3 py-1 bg-neon/10 text-neon text-xs rounded-full">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Fashion styles */}
            {fashionStyles.length > 0 && (
              <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                  <Shirt className="w-4 h-4 text-purple-400" />
                  Styles mode
                </h2>
                <div className="flex flex-wrap gap-2">
                  {fashionStyles.map((s: string) => (
                    <span key={s} className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Interests */}
            {interests.length > 0 && (
              <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                  <Star className="w-4 h-4 text-yellow-400" />
                  Centres d&apos;intérêt
                </h2>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i: string) => (
                    <span key={i} className="px-3 py-1 bg-white/5 text-pur/70 text-xs rounded-full">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* If no preferences set */}
            {musicGenres.length === 0 && fashionStyles.length === 0 && interests.length === 0 && (
              <div className="bg-secondaire rounded-2xl border border-white/5 p-5 text-center">
                <Users className="w-8 h-8 text-pur/30 mx-auto mb-3" />
                <p className="text-sm text-pur/50 mb-3">Complétez votre profil pour personaliser votre expérience</p>
                <Link
                  href={`/${locale}/profile/edit`}
                  className="text-neon text-sm hover:text-teal-300 transition-colors"
                >
                  Ajouter mes préférences →
                </Link>
              </div>
            )}
          </div>

          {/* Right column — posts */}
          <div className="md:col-span-2">
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <h2 className="text-sm font-semibold text-white mb-5">Mes publications</h2>

              {user.feedPosts && user.feedPosts.length > 0 ? (
                <div className="space-y-4">
                  {user.feedPosts.map((post: any) => (
                    <div key={post.id} className="border-b border-white/5 last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          post.type === 'Playlist' ? 'bg-neon/10 text-neon' :
                          post.type === 'Look' ? 'bg-purple-500/10 text-purple-300' :
                          'bg-white/5 text-pur/60'
                        }`}>
                          {post.type}
                        </span>
                        <span className="text-xs text-pur/40">
                          {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <p className="text-sm text-pur/80 line-clamp-3">{post.content}</p>
                      <div className="flex gap-4 mt-2 text-xs text-pur/40">
                        <span>❤️ {post.likesCount}</span>
                        <span>💬 {post.commentsCount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-pur/40 text-sm mb-4">Aucune publication pour le moment</p>
                  <Link
                    href={`/${locale}/social`}
                    className="inline-flex items-center gap-2 bg-neon/10 text-neon px-4 py-2 rounded-lg text-sm hover:bg-neon/20 transition-colors"
                  >
                    Créer ma première publication
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
