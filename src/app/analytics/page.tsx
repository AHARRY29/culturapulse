'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BarChart3, TrendingUp, Users, Globe, Music, Palette, Calendar, Star, Eye, Heart, Share2, ArrowUp, ArrowDown, Filter, Download, RefreshCw, MapPin, Clock, Zap } from 'lucide-react';

interface AnalyticsStat {
  id: string;
  title: string;
  value: string;
  change: number;
  icon: any;
  color: string;
  trend: 'up' | 'down' | 'stable';
}

interface CulturalTrend {
  id: number;
  category: 'music' | 'fashion' | 'events' | 'social';
  name: string;
  popularity: number;
  growth: number;
  region: string;
  color: string;
}

interface UserEngagement {
  date: string;
  posts: number;
  likes: number;
  shares: number;
  comments: number;
}

interface DemographicData {
  ageGroup: string;
  percentage: number;
  color: string;
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<AnalyticsStat[]>([]);
  const [trends, setTrends] = useState<CulturalTrend[]>([]);
  const [engagement, setEngagement] = useState<UserEngagement[]>([]);
  const [demographics, setDemographics] = useState<DemographicData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'cultural' | 'engagement' | 'demographics'>('overview');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    try {
      // Simulate API call for analytics data
      const mockStats: AnalyticsStat[] = [
        {
          id: 'total-users',
          title: 'Utilisateurs actifs',
          value: '124.5K',
          change: 12.5,
          icon: Users,
          color: 'from-blue-500 to-indigo-500',
          trend: 'up'
        },
        {
          id: 'cultural-interactions',
          title: 'Interactions culturelles',
          value: '2.8M',
          change: 18.2,
          icon: Heart,
          color: 'from-pink-500 to-rose-500',
          trend: 'up'
        },
        {
          id: 'global-reach',
          title: 'Portée mondiale',
          value: '89 pays',
          change: 5.1,
          icon: Globe,
          color: 'from-green-500 to-emerald-500',
          trend: 'up'
        },
        {
          id: 'content-created',
          title: 'Contenu créé',
          value: '45.2K',
          change: -2.3,
          icon: Star,
          color: 'from-purple-500 to-violet-500',
          trend: 'down'
        }
      ];

      const mockTrends: CulturalTrend[] = [
        {
          id: 1,
          category: 'music',
          name: 'Afrobeats Fusion',
          popularity: 95,
          growth: 23,
          region: 'Global',
          color: 'from-orange-500 to-red-500'
        },
        {
          id: 2,
          category: 'fashion',
          name: 'Sustainable Streetwear',
          popularity: 88,
          growth: 31,
          region: 'Europe',
          color: 'from-green-500 to-emerald-500'
        },
        {
          id: 3,
          category: 'events',
          name: 'Digital Art Exhibitions',
          popularity: 76,
          growth: 19,
          region: 'Asie',
          color: 'from-purple-500 to-pink-500'
        },
        {
          id: 4,
          category: 'social',
          name: 'Cultural Exchange',
          popularity: 82,
          growth: 15,
          region: 'Amérique du Nord',
          color: 'from-blue-500 to-indigo-500'
        }
      ];

      const mockEngagement: UserEngagement[] = [
        { date: '2024-01-15', posts: 1250, likes: 8900, shares: 2340, comments: 1890 },
        { date: '2024-01-16', posts: 1380, likes: 9200, shares: 2580, comments: 2100 },
        { date: '2024-01-17', posts: 1420, likes: 9800, shares: 2690, comments: 2250 },
        { date: '2024-01-18', posts: 1560, likes: 10500, shares: 2890, comments: 2450 },
        { date: '2024-01-19', posts: 1680, likes: 11200, shares: 3120, comments: 2680 },
        { date: '2024-01-20', posts: 1750, likes: 12100, shares: 3350, comments: 2890 },
        { date: '2024-01-21', posts: 1890, likes: 13200, shares: 3680, comments: 3120 }
      ];

      const mockDemographics: DemographicData[] = [
        { ageGroup: '18-24', percentage: 32, color: 'from-pink-500 to-rose-500' },
        { ageGroup: '25-34', percentage: 28, color: 'from-purple-500 to-violet-500' },
        { ageGroup: '35-44', percentage: 22, color: 'from-blue-500 to-indigo-500' },
        { ageGroup: '45-54', percentage: 12, color: 'from-green-500 to-emerald-500' },
        { ageGroup: '55+', percentage: 6, color: 'from-orange-500 to-red-500' }
      ];

      setStats(mockStats);
      setTrends(mockTrends);
      setEngagement(mockEngagement);
      setDemographics(mockDemographics);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'music': return <Music className="w-5 h-5" />;
      case 'fashion': return <Palette className="w-5 h-5" />;
      case 'events': return <Calendar className="w-5 h-5" />;
      case 'social': return <Users className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Analyse des données culturelles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                🎭 CulturaPulse
              </Link>
              <div className="hidden md:block text-gray-400">→</div>
              <h1 className="text-xl font-semibold">📊 Analytics</h1>
            </div>

            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="90d">90 derniers jours</option>
                <option value="1y">1 an</option>
              </select>
              
              <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all">
                <Download className="w-4 h-4" />
                <span className="hidden md:block text-sm">Export</span>
              </button>

              <button 
                onClick={loadAnalyticsData}
                className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden md:block text-sm">Actualiser</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 bg-white/10 rounded-full p-1">
          {[
            { key: 'overview', label: 'Vue d\'ensemble', icon: BarChart3 },
            { key: 'cultural', label: 'Tendances Culturelles', icon: TrendingUp },
            { key: 'engagement', label: 'Engagement', icon: Heart },
            { key: 'demographics', label: 'Démographie', icon: Users }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                activeTab === key 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium' 
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Stats Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div key={stat.id} className={`bg-gradient-to-br ${stat.color}/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:scale-105 transition-all`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center space-x-1 text-sm ${
                    stat.trend === 'up' ? 'text-green-400' : 
                    stat.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : 
                     stat.trend === 'down' ? <ArrowDown className="w-4 h-4" /> : null}
                    <span>{stat.change > 0 ? '+' : ''}{stat.change}%</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{stat.value}</h3>
                <p className="text-gray-300 text-sm">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Cultural Trends Section */}
        {activeTab === 'cultural' && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">🌍 Tendances culturelles mondiales</h2>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500">
                  <option value="all">Toutes les régions</option>
                  <option value="europe">Europe</option>
                  <option value="asia">Asie</option>
                  <option value="america">Amérique</option>
                  <option value="africa">Afrique</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {trends.map((trend) => (
                <div key={trend.id} className={`bg-gradient-to-br ${trend.color}/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:scale-105 transition-all`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${trend.color} rounded-xl flex items-center justify-center`}>
                        {getCategoryIcon(trend.category)}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{trend.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <MapPin className="w-3 h-3" />
                          <span>{trend.region}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{trend.popularity}%</div>
                      <div className="text-sm text-green-400 flex items-center space-x-1">
                        <ArrowUp className="w-3 h-3" />
                        <span>+{trend.growth}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">Popularité</span>
                      <span className="text-white font-medium">{trend.popularity}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${trend.color} h-2 rounded-full transition-all`}
                        style={{ width: `${trend.popularity}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="capitalize bg-white/10 px-3 py-1 rounded-full">{trend.category}</span>
                    <span className="text-gray-400">Croissance hebdomadaire</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Engagement Analytics */}
        {activeTab === 'engagement' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">💖 Analyse d'engagement</h2>
            
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Engagement sur 7 jours</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                    <span>Posts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Likes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Partages</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span>Commentaires</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-4">
                {engagement.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xs text-gray-400 mb-2">
                      {new Date(day.date).toLocaleDateString('fr-FR', { weekday: 'short' })}
                    </div>
                    <div className="space-y-2">
                      <div 
                        className="bg-pink-500 rounded-t"
                        style={{ height: `${(day.posts / 2000) * 100}px`, minHeight: '20px' }}
                        title={`${day.posts} posts`}
                      ></div>
                      <div 
                        className="bg-blue-500"
                        style={{ height: `${(day.likes / 15000) * 100}px`, minHeight: '20px' }}
                        title={`${day.likes} likes`}
                      ></div>
                      <div 
                        className="bg-green-500"
                        style={{ height: `${(day.shares / 4000) * 100}px`, minHeight: '20px' }}
                        title={`${day.shares} partages`}
                      ></div>
                      <div 
                        className="bg-purple-500 rounded-b"
                        style={{ height: `${(day.comments / 3500) * 100}px`, minHeight: '20px' }}
                        title={`${day.comments} commentaires`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold">Taux d'engagement</h4>
                    <p className="text-sm text-gray-400">Moyenne quotidienne</p>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">8.7%</div>
                <div className="text-sm text-green-400 flex items-center space-x-1">
                  <ArrowUp className="w-3 h-3" />
                  <span>+1.2% vs période précédente</span>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold">Portée virale</h4>
                    <p className="text-sm text-gray-400">Contenu partagé</p>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">2.8M</div>
                <div className="text-sm text-green-400 flex items-center space-x-1">
                  <ArrowUp className="w-3 h-3" />
                  <span>+15.8% vs période précédente</span>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold">Temps moyen</h4>
                    <p className="text-sm text-gray-400">Sur l'application</p>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">23 min</div>
                <div className="text-sm text-green-400 flex items-center space-x-1">
                  <ArrowUp className="w-3 h-3" />
                  <span>+3.2 min vs période précédente</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Demographics */}
        {activeTab === 'demographics' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">👥 Démographie des utilisateurs</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
                <h3 className="text-xl font-bold mb-6">Répartition par âge</h3>
                <div className="space-y-4">
                  {demographics.map((demo, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 bg-gradient-to-r ${demo.color} rounded-full`}></div>
                        <span className="font-medium">{demo.ageGroup} ans</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-32 bg-white/10 rounded-full h-2">
                          <div 
                            className={`bg-gradient-to-r ${demo.color} h-2 rounded-full transition-all`}
                            style={{ width: `${demo.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold w-12 text-right">{demo.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
                <h3 className="text-xl font-bold mb-6">Répartition géographique</h3>
                <div className="space-y-4">
                  {[
                    { region: 'Europe', percentage: 35, color: 'from-blue-500 to-indigo-500' },
                    { region: 'Amérique du Nord', percentage: 28, color: 'from-green-500 to-emerald-500' },
                    { region: 'Asie', percentage: 22, color: 'from-purple-500 to-violet-500' },
                    { region: 'Amérique du Sud', percentage: 10, color: 'from-orange-500 to-red-500' },
                    { region: 'Afrique', percentage: 5, color: 'from-pink-500 to-rose-500' }
                  ].map((region, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{region.region}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-32 bg-white/10 rounded-full h-2">
                          <div 
                            className={`bg-gradient-to-r ${region.color} h-2 rounded-full transition-all`}
                            style={{ width: `${region.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold w-12 text-right">{region.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Real-time Activity */}
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Activité en temps réel</h3>
                <p className="text-gray-300">Données mises à jour en continu</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400">En direct</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">847</div>
              <p className="text-sm text-gray-400">Utilisateurs connectés</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400 mb-2">23</div>
              <p className="text-sm text-gray-400">Posts/minute</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">156</div>
              <p className="text-sm text-gray-400">Likes/minute</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">89</div>
              <p className="text-sm text-gray-400">Partages/minute</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
