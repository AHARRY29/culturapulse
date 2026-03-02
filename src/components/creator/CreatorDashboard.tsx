// @ts-nocheck
'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, Users, Heart, MessageCircle, Share2, Eye,
  Download, Calendar, Target, Award, DollarSign, Clock
} from 'lucide-react';
import { analyticsService } from '@/lib/services/analytics-service';

const CreatorDashboard: React.FC = () => {
  const { data: session } = useSession();
  const [analytics, setAnalytics] = React.useState<any>(null);
  const [performance, setPerformance] = React.useState<any>(null);
  const [trends, setTrends] = React.useState<any>(null);
  const [recommendations, setRecommendations] = React.useState<any>(null);
  const [selectedPeriod, setSelectedPeriod] = React.useState<'day' | 'week' | 'month' | 'year'>('month');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (session?.user?.id) {
      loadCreatorData();
    }
  }, [session?.user?.id, selectedPeriod]);

  const loadCreatorData = async () => {
    try {
      setLoading(true);
      
      const [analyticsData, trendsData, recsData] = await Promise.all([
        analyticsService.getCreatorAnalytics(session!.user.id, selectedPeriod),
        analyticsService.getTrendingData(),
        analyticsService.getContentRecommendations(session!.user.id)
      ]);
      
      setAnalytics(analyticsData);
      setTrends(trendsData);
      setRecommendations(recsData);
      
      // Charger les performances du contenu principal
      if (analyticsData?.topContent?.[0]) {
        const perfData = await analyticsService.getContentPerformance(
          analyticsData.topContent[0].contentId
        );
        setPerformance(perfData);
      }

    } catch (error) {
      console.error('Erreur chargement données créateur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format: 'json' | 'csv') => {
    try {
      const data = await analyticsService.exportAnalytics(session!.user.id, format, selectedPeriod);
      
      const blob = new Blob([data], { 
        type: format === 'csv' ? 'text/csv' : 'application/json' 
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analytics_${selectedPeriod}.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Erreur export:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="text-gray-300 mt-4">Chargement des analytics...</p>
        </div>
      </div>
    );
  }

  const COLORS = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

  // Données pour les graphiques
  const weeklyData = [
    { day: 'Lun', views: 240, likes: 45, comments: 12 },
    { day: 'Mar', views: 300, likes: 67, comments: 18 },
    { day: 'Mer', views: 180, likes: 34, comments: 8 },
    { day: 'Jeu', views: 420, likes: 89, comments: 25 },
    { day: 'Ven', views: 380, likes: 76, comments: 22 },
    { day: 'Sam', views: 520, likes: 102, comments: 31 },
    { day: 'Dim', views: 350, likes: 68, comments: 19 }
  ];

  const demographicsData = performance?.demographics ? [
    { name: '18-24', value: performance.demographics.ageGroups['18-24'] },
    { name: '25-34', value: performance.demographics.ageGroups['25-34'] },
    { name: '35-44', value: performance.demographics.ageGroups['35-44'] },
    { name: '45+', value: performance.demographics.ageGroups['45+'] }
  ] : [];

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Tableau de Bord Créateur</h1>
            <p className="text-gray-400">Analysez vos performances et optimisez votre contenu</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Sélecteur de période */}
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as any)}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2"
            >
              <option value="day">Aujourd'hui</option>
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
              <option value="year">Cette année</option>
            </select>
            
            {/* Boutons d'export */}
            <button
              onClick={() => handleExport('csv')}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>CSV</span>
            </button>
            
            <button
              onClick={() => handleExport('json')}
              className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>JSON</span>
            </button>
          </div>
        </div>

        {/* KPIs */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Abonnés</p>
                  <p className="text-2xl font-bold text-white">{analytics.totalFollowers.toLocaleString()}</p>
                  <p className={`text-sm ${analytics.followerGrowth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {analytics.followerGrowth > 0 ? '+' : ''}{analytics.followerGrowth}%
                  </p>
                </div>
                <Users className="w-8 h-8 text-purple-500" />
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Engagement</p>
                  <p className="text-2xl font-bold text-white">{analytics.averageEngagement.toFixed(1)}%</p>
                  <p className="text-sm text-green-400">+2.3%</p>
                </div>
                <Heart className="w-8 h-8 text-red-500" />
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Contenu</p>
                  <p className="text-2xl font-bold text-white">{analytics.totalContent}</p>
                  <p className="text-sm text-blue-400">Ce mois</p>
                </div>
                <Target className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            {analytics.revenueMetrics && (
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Revenus</p>
                    <p className="text-2xl font-bold text-white">{analytics.revenueMetrics.totalEarnings}€</p>
                    <p className="text-sm text-yellow-400">Moy. {analytics.revenueMetrics.avgPerPost}€/post</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-yellow-500" />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Graphique d'engagement hebdomadaire */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-4">Engagement Hebdomadaire</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Area type="monotone" dataKey="views" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="likes" stackId="1" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.3} />
                <Area type="monotone" dataKey="comments" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Démographiques de l'audience */}
          {demographicsData.length > 0 && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Démographie Audience</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={demographicsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {demographicsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Top Content */}
          {analytics?.topContent && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-500" />
                Top Contenu
              </h3>
              <div className="space-y-4">
                {analytics.topContent.slice(0, 5).map((content: any, index: number) => (
                  <div key={content.contentId} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{content.title}</p>
                      <p className="text-gray-400 text-sm">
                        {content.metrics.engagementRate.toFixed(1)}% engagement
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">{content.metrics.views}</p>
                      <p className="text-gray-400 text-sm">vues</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tendances */}
          {trends && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                Tendances
              </h3>
              <div className="space-y-4">
                {trends.hashtags.slice(0, 5).map((tag: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{tag.tag}</p>
                      <p className="text-gray-400 text-sm">{tag.count} utilisations</p>
                    </div>
                    <div className={`text-sm px-2 py-1 rounded ${
                      tag.growth > 0 ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                    }`}>
                      {tag.growth > 0 ? '+' : ''}{tag.growth.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommandations */}
          {recommendations && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-500" />
                Recommandations
              </h3>
              <div className="space-y-4">
                
                <div>
                  <h4 className="text-white font-medium mb-2 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Meilleurs moments
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {recommendations.bestTimes.map((time: string) => (
                      <span key={time} className="bg-purple-900 text-purple-300 px-2 py-1 rounded text-sm">
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-2">Tags suggérés</h4>
                  <div className="flex flex-wrap gap-2">
                    {recommendations.suggestedTags.map((tag: string) => (
                      <span key={tag} className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-medium mb-2">Insights</h4>
                  <div className="space-y-2">
                    {recommendations.insights.map((insight: string, index: number) => (
                      <p key={index} className="text-gray-300 text-sm">{insight}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
