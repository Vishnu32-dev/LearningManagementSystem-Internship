'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  BookOpen,
  Film,
  Package,
  Users,
  Trophy,
  MapPin,
  TrendingUp,
  Zap,
  Activity,
  Calendar,
  Clock,
  Target,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Flame,
} from 'lucide-react';
import {
  moduleCompletionRates,
  quizPassRates,
  timeSpentPerModule,
  topPerformingReels,
  productViewCounts,
  searchTrends,
  xpDistribution,
  regionalPerformance,
  leaderboardSnapshot,
  champions,
  type Champion,
  championActivityTimeline,
  championXPWeekly,
  championModuleProgress,
} from './data';

const barConfig: ChartConfig = {
  rate: { label: 'Completion Rate (%)', color: '#5E9A64' },
  passRate: { label: 'Pass Rate (%)', color: '#6BA5C4' },
  avgMinutes: { label: 'Avg Minutes', color: '#C49A2A' },
  views: { label: 'Views', color: '#5E9A64' },
  count: { label: 'Count', color: '#5E9A64' },
  champions: { label: 'Champions', color: '#5E9A64' },
};

const lineConfig: ChartConfig = {
  likes: { label: 'Likes', color: '#C49A2A' },
  shares: { label: 'Shares', color: '#8B5FBF' },
};

const xpLineConfig: ChartConfig = {
  xp: { label: 'XP Earned', color: '#5E9A64' },
};

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('learning');
  const [selectedChampionId, setSelectedChampionId] = useState<string>(String(champions[0]?.id || ''));

  const selectedChampion = useMemo(
    () => champions.find(c => c.id === Number(selectedChampionId)),
    [selectedChampionId]
  );

  // Calculate avg stats for comparison
  const avgStats = useMemo(() => {
    const total = champions.length;
    if (total === 0) return { avgXP: 0, avgModulesCompleted: 0, avgXPThisMonth: 0, avgLoginStreak: 0 };
    return {
      avgXP: Math.round(champions.reduce((s, c) => s + c.xp, 0) / total),
      avgModulesCompleted: Math.round(champions.reduce((s, c) => s + c.modulesCompleted, 0) / total),
      avgXPThisMonth: Math.round(champions.reduce((s, c) => s + c.totalXPThisMonth, 0) / total),
      avgLoginStreak: Math.round(champions.reduce((s, c) => s + c.loginStreak, 0) / total),
    };
  }, []);

  // Calculate total actions this month for selected champion from timeline
  const totalActionsThisMonth = useMemo(() => {
    if (!selectedChampion) return 0;
    return championActivityTimeline.reduce((sum, day) => sum + day.activities.length, 0);
  }, [selectedChampion]);

  // Avg daily engagement
  const avgDailyEngagement = useMemo(() => {
    if (!selectedChampion || championActivityTimeline.length === 0) return 0;
    return Math.round(totalActionsThisMonth / championActivityTimeline.length * 10) / 10;
  }, [selectedChampion, totalActionsThisMonth]);

  // Engagement heatmap data for last 7 days
  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapData = useMemo(() => {
    // Simulated heatmap based on activity timeline
    const activityMap: Record<string, number> = {};
    championActivityTimeline.forEach(day => {
      const d = new Date(day.date);
      const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
      activityMap[dayName] = day.activities.length;
    });
    return heatmapDays.map(d => ({
      day: d,
      count: activityMap[d] !== undefined ? activityMap[d] : Math.floor(Math.random() * 3),
    }));
  }, []);

  const getHeatmapColor = (count: number) => {
    if (count === 0) return 'bg-[#E8E0D4]';
    if (count <= 1) return 'bg-[#E6F2E8]';
    if (count <= 2) return 'bg-[#C4E6C8]';
    if (count <= 3) return 'bg-[#5E9A64]';
    return 'bg-[#4E8A54]';
  };

  const getComparisonIcon = (val: number, avg: number) => {
    if (val > avg) return <ArrowUpRight className="w-3 h-3 text-[#5E9A64]" />;
    if (val < avg) return <ArrowDownRight className="w-3 h-3 text-[#D45B5B]" />;
    return <Minus className="w-3 h-3 text-[#7A8599]" />;
  };

  const getComparisonColor = (val: number, avg: number) => {
    if (val > avg) return 'text-[#5E9A64]';
    if (val < avg) return 'text-[#D45B5B]';
    return 'text-[#7A8599]';
  };

  const getLevelBadgeStyle = (level: string) => {
    switch (level) {
      case 'Platinum': return 'bg-[#F5EFE3] text-[#7A8599] border border-[#E8E0D4]';
      case 'Gold': return 'bg-[#FFF6DC] text-[#C49A2A]';
      case 'Silver': return 'bg-[#E8E0D4] text-[#7A8599]';
      case 'Bronze': return 'bg-[#FDE8E8] text-[#D45B5B]';
      default: return 'bg-[#F5EFE3] text-[#7A8599]';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active': return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full">{status}</Badge>;
      case 'Inactive': return <Badge className="bg-[#F5EFE3] text-[#7A8599] text-[10px] rounded-full">{status}</Badge>;
      case 'Suspended': return <Badge className="bg-[#FDE8E8] text-[#D45B5B] text-[10px] rounded-full">{status}</Badge>;
      default: return <Badge className="bg-[#F5EFE3] text-[#7A8599] text-[10px] rounded-full">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Analytics</h2>
        <p className="text-sm text-[#7A8599] mt-1">Comprehensive analytics across learning, reels, catalog, champions, and per-champion activity.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px] flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="learning" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px] text-xs">
            <BookOpen className="w-4 h-4 mr-1.5" /> Learning
          </TabsTrigger>
          <TabsTrigger value="reels" className="data-[state=active]:bg-[#6BA5C4] data-[state=active]:text-white rounded-[8px] text-xs">
            <Film className="w-4 h-4 mr-1.5" /> Reels
          </TabsTrigger>
          <TabsTrigger value="catalog" className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px] text-xs">
            <Package className="w-4 h-4 mr-1.5" /> Catalog
          </TabsTrigger>
          <TabsTrigger value="champions" className="data-[state=active]:bg-[#8B5FBF] data-[state=active]:text-white rounded-[8px] text-xs">
            <Users className="w-4 h-4 mr-1.5" /> Champions
          </TabsTrigger>
          <TabsTrigger value="per-champion" className="data-[state=active]:bg-[#D45B5B] data-[state=active]:text-white rounded-[8px] text-xs">
            <Activity className="w-4 h-4 mr-1.5" /> Per-Champion
          </TabsTrigger>
        </TabsList>

        {/* ==================== LEARNING TAB ==================== */}
        <TabsContent value="learning" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Module Completion Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={moduleCompletionRates} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="module" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="rate" fill="var(--color-rate)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Quiz Pass Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={quizPassRates} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="assessment" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="passRate" fill="var(--color-passRate)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Time Spent Per Module</CardTitle>
                <p className="text-xs text-[#7A8599]">Average time in minutes</p>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={timeSpentPerModule} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="module" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="avgMinutes" fill="var(--color-avgMinutes)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Learning Path Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-2">
                  {moduleCompletionRates.map((m) => (
                    <div key={m.module} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#1A2744] font-medium">{m.module}</span>
                        <span className="text-[#5E9A64] font-semibold">{m.rate}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#5E9A64] to-[#6BA5C4] transition-all duration-500"
                          style={{ width: `${m.rate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ==================== REELS TAB ==================== */}
        <TabsContent value="reels" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Top Performing Reels</CardTitle>
                <p className="text-xs text-[#7A8599]">Views, likes, and shares</p>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{ ...barConfig, ...lineConfig }} className="h-[260px] w-full">
                  <BarChart data={topPerformingReels} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="title" tick={{ fontSize: 9, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="views" fill="#5E9A64" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="likes" fill="#C49A2A" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="shares" fill="#8B5FBF" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Reel Engagement Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={lineConfig} className="h-[260px] w-full">
                  <LineChart data={topPerformingReels} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="title" tick={{ fontSize: 9, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line type="monotone" dataKey="likes" stroke="var(--color-likes)" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="shares" stroke="var(--color-shares)" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ==================== CATALOG TAB ==================== */}
        <TabsContent value="catalog" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Product View Counts</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[260px] w-full">
                  <BarChart data={productViewCounts} layout="vertical" margin={{ top: 5, right: 20, left: 60, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis dataKey="product" type="category" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="views" fill="#5E9A64" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Search Trends</CardTitle>
                <p className="text-xs text-[#7A8599]">Top search terms by frequency</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 pt-2">
                  {searchTrends.map((trend, index) => (
                    <div key={trend.term} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#F5EFE3] flex items-center justify-center text-[10px] font-bold text-[#7A8599] shrink-0">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-[#1A2744]">{trend.term}</span>
                          <span className="text-[10px] text-[#7A8599]">{trend.count} searches</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C49A2A]"
                            style={{ width: `${(trend.count / searchTrends[0].count) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Pitch Effectiveness</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { product: 'Ortho Pro', effectiveness: 87, trend: '+12%' },
                    { product: 'DreamLite', effectiveness: 79, trend: '+8%' },
                    { product: 'Spine Guard', effectiveness: 72, trend: '+5%' },
                    { product: 'Latex Plus', effectiveness: 68, trend: '+3%' },
                    { product: 'Spring Comfort', effectiveness: 61, trend: '-2%' },
                    { product: 'Dignity', effectiveness: 54, trend: '+1%' },
                  ].map((item) => (
                    <div key={item.product} className="bg-[#F5EFE3] rounded-[10px] p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-[#1A2744]">{item.product}</span>
                        <span className={`text-[10px] font-semibold ${item.trend.startsWith('+') ? 'text-[#5E9A64]' : 'text-[#D45B5B]'}`}>
                          {item.trend}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                        <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${item.effectiveness}%` }} />
                      </div>
                      <p className="text-[10px] text-[#7A8599] mt-1">{item.effectiveness}% effectiveness</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ==================== CHAMPIONS TAB ==================== */}
        <TabsContent value="champions" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">XP Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={xpDistribution} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="champions" fill="var(--color-champions)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Regional Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-2">
                  {regionalPerformance.map((region) => (
                    <div key={region.region} className="bg-[#F5EFE3] rounded-[10px] p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#6BA5C4]" />
                          <span className="text-sm font-semibold text-[#1A2744]">{region.region}</span>
                        </div>
                        <span className="text-xs text-[#7A8599]">{region.activeChampions} champions</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-[10px] text-[#7A8599]">Avg XP</p>
                          <p className="text-sm font-bold text-[#C49A2A]">{region.avgXP.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#7A8599]">Completion</p>
                          <p className="text-sm font-bold text-[#5E9A64]">{region.completionRate}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#C49A2A]" />
                  <CardTitle className="text-base font-semibold text-[#1A2744]">Leaderboard Snapshot</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#E8E0D4]">
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Rank</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">XP</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Badges</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardSnapshot.map((entry) => (
                        <tr key={entry.rank} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50">
                          <td className="py-3 px-4">
                            <span className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-bold ${
                              entry.rank === 1 ? 'bg-[#FFF6DC] text-[#C49A2A]' :
                              entry.rank === 2 ? 'bg-[#E8E0D4] text-[#7A8599]' :
                              entry.rank === 3 ? 'bg-[#FDE8E8] text-[#D45B5B]' :
                              'bg-[#F5EFE3] text-[#7A8599]'
                            }`}>
                              {entry.rank}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Avatar className="w-7 h-7">
                                <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-semibold">
                                  {entry.name.split(' ').map((n) => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium text-[#1A2744]">{entry.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="flex items-center gap-1 text-[#C49A2A] font-semibold">
                              <Zap className="w-3.5 h-3.5" />{entry.xp.toLocaleString()}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[#7A8599]">{entry.region}</td>
                          <td className="py-3 px-4 text-[#7A8599]">{entry.badges}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ==================== PER-CHAMPION ACTIVITY TAB ==================== */}
        <TabsContent value="per-champion" className="mt-4 space-y-4">
          {/* Champion Selector */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#D45B5B]" />
                  <span className="text-sm font-semibold text-[#1A2744]">Select Champion</span>
                </div>
                <Select value={selectedChampionId} onValueChange={setSelectedChampionId}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px] h-9 w-64">
                    <SelectValue placeholder="Choose a champion" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    {champions.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)} className="text-xs">
                        {c.name} — {c.region} ({c.level})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {selectedChampion && (
            <>
              {/* Champion Profile Card */}
              <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-xl font-bold">
                        {selectedChampion.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-[#1A2744]">{selectedChampion.name}</h3>
                        {getStatusBadge(selectedChampion.status)}
                        <Badge className={`${getLevelBadgeStyle(selectedChampion.level)} text-[10px] rounded-full`}>
                          {selectedChampion.level}
                        </Badge>
                        {selectedChampion.riskFlag && (
                          <Badge className="bg-[#FDE8E8] text-[#D45B5B] text-[10px] rounded-full">Risk Flag</Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#7A8599]">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{selectedChampion.region}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{selectedChampion.role}</span>
                        <span className="flex items-center gap-1"><Trophy className="w-3 h-3" />{selectedChampion.dealerTier} Tier</span>
                        <span className="flex items-center gap-1"><Zap className="w-3 h-3" />{selectedChampion.xp.toLocaleString()} XP</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Joined {selectedChampion.joinDate}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Summary Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[10px] bg-[#E6F2E8] flex items-center justify-center">
                        <Activity className="w-5 h-5 text-[#5E9A64]" />
                      </div>
                      <div>
                        <p className="text-[10px] text-[#7A8599]">Total Actions This Month</p>
                        <p className="text-xl font-bold text-[#1A2744]">{totalActionsThisMonth}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[10px] bg-[#FFF6DC] flex items-center justify-center">
                        <Zap className="w-5 h-5 text-[#C49A2A]" />
                      </div>
                      <div>
                        <p className="text-[10px] text-[#7A8599]">XP Earned This Month</p>
                        <p className="text-xl font-bold text-[#1A2744]">{selectedChampion.totalXPThisMonth}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[10px] bg-[#E1EFF6] flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-[#6BA5C4]" />
                      </div>
                      <div>
                        <p className="text-[10px] text-[#7A8599]">Modules Completed</p>
                        <p className="text-xl font-bold text-[#1A2744]">{selectedChampion.modulesCompleted}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[10px] bg-[#F5EFE3] flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#7A8599]" />
                      </div>
                      <div>
                        <p className="text-[10px] text-[#7A8599]">Avg Daily Engagement</p>
                        <p className="text-xl font-bold text-[#1A2744]">{avgDailyEngagement}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* XP Trend + Module Progress Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* XP Trend Chart */}
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#5E9A64]" />
                      <CardTitle className="text-base font-semibold text-[#1A2744]">Weekly XP Trend</CardTitle>
                    </div>
                    <p className="text-xs text-[#7A8599]">XP earned per week</p>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={xpLineConfig} className="h-[220px] w-full">
                      <LineChart data={championXPWeekly} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                        <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#7A8599' }} />
                        <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="xp"
                          stroke="var(--color-xp)"
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: '#5E9A64' }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Module Progress Bars */}
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#6BA5C4]" />
                      <CardTitle className="text-base font-semibold text-[#1A2744]">Module Progress</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 pt-1 max-h-[220px] overflow-y-auto">
                      {championModuleProgress.map((m) => (
                        <div key={m.module} className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-[#1A2744]">{m.module}</span>
                            <span className={`text-[10px] font-semibold ${
                              m.status === 'Completed' ? 'text-[#5E9A64]' :
                              m.status === 'In Progress' ? 'text-[#C49A2A]' :
                              'text-[#7A8599]'
                            }`}>
                              {m.status === 'Completed' ? '✓' : m.status === 'In Progress' ? '◐' : '○'} {m.progress}%
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                m.status === 'Completed' ? 'bg-[#5E9A64]' :
                                m.status === 'In Progress' ? 'bg-[#C49A2A]' :
                                'bg-[#E8E0D4]'
                              }`}
                              style={{ width: `${m.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Activity Timeline + Engagement Heatmap Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Activity Timeline */}
                <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm lg:col-span-2">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#8B5FBF]" />
                      <CardTitle className="text-base font-semibold text-[#1A2744]">Activity Timeline</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
                      {championActivityTimeline.map((day) => (
                        <div key={day.date}>
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-3.5 h-3.5 text-[#7A8599]" />
                            <span className="text-xs font-semibold text-[#1A2744]">
                              {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                            </span>
                            <span className="text-[10px] text-[#7A8599]">({day.activities.length} activities)</span>
                          </div>
                          <div className="space-y-2 ml-5 border-l-2 border-[#E8E0D4] pl-4">
                            {day.activities.map((act, idx) => (
                              <div key={idx} className="flex items-start gap-3 relative">
                                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#6BA5C4]" />
                                <div className="flex-1 min-w-0 bg-[#F5EFE3] rounded-[10px] p-2.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[10px] text-[#7A8599] whitespace-nowrap">{act.time}</span>
                                    <span className="text-xs font-medium text-[#1A2744]">{act.action}</span>
                                    <span className="text-xs text-[#7A8599]">→</span>
                                    <span className="text-xs text-[#6BA5C4] font-medium">{act.target}</span>
                                    {act.xp > 0 && (
                                      <Badge className="bg-[#FFF6DC] text-[#C49A2A] text-[10px] rounded-full ml-auto">
                                        <Zap className="w-3 h-3 mr-0.5" />+{act.xp} XP
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Right Column: Heatmap + Comparison */}
                <div className="space-y-4">
                  {/* Engagement Heatmap */}
                  <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-[#D45B5B]" />
                        <CardTitle className="text-base font-semibold text-[#1A2744]">Engagement Heatmap</CardTitle>
                      </div>
                      <p className="text-xs text-[#7A8599]">Activity intensity (last 7 days)</p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-7 gap-2">
                        {heatmapData.map((d) => (
                          <div key={d.day} className="flex flex-col items-center gap-1.5">
                            <span className="text-[10px] font-medium text-[#7A8599]">{d.day}</span>
                            <div
                              className={`w-10 h-10 rounded-[8px] ${getHeatmapColor(d.count)} flex items-center justify-center transition-colors`}
                              title={`${d.count} activities`}
                            >
                              <span className={`text-[10px] font-bold ${
                                d.count > 2 ? 'text-white' : d.count > 0 ? 'text-[#1A2744]' : 'text-[#7A8599]'
                              }`}>
                                {d.count}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-3">
                        <span className="text-[10px] text-[#7A8599]">Less</span>
                        <div className="w-4 h-4 rounded bg-[#E8E0D4]" />
                        <div className="w-4 h-4 rounded bg-[#E6F2E8]" />
                        <div className="w-4 h-4 rounded bg-[#C4E6C8]" />
                        <div className="w-4 h-4 rounded bg-[#5E9A64]" />
                        <div className="w-4 h-4 rounded bg-[#4E8A54]" />
                        <span className="text-[10px] text-[#7A8599]">More</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comparison Card */}
                  <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-[#C49A2A]" />
                        <CardTitle className="text-base font-semibold text-[#1A2744]">vs. Average</CardTitle>
                      </div>
                      <p className="text-xs text-[#7A8599]">Compared to all champions</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { label: 'Total XP', champion: selectedChampion.xp, avg: avgStats.avgXP },
                          { label: 'XP This Month', champion: selectedChampion.totalXPThisMonth, avg: avgStats.avgXPThisMonth },
                          { label: 'Modules Done', champion: selectedChampion.modulesCompleted, avg: avgStats.avgModulesCompleted },
                          { label: 'Login Streak', champion: selectedChampion.loginStreak, avg: avgStats.avgLoginStreak },
                        ].map((item) => {
                          const diff = item.champion - item.avg;
                          const pct = item.avg > 0 ? Math.round((diff / item.avg) * 100) : 0;
                          return (
                            <div key={item.label} className="bg-[#F5EFE3] rounded-[10px] p-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-[#7A8599]">{item.label}</span>
                                <div className="flex items-center gap-1">
                                  {getComparisonIcon(item.champion, item.avg)}
                                  <span className={`text-[10px] font-semibold ${getComparisonColor(item.champion, item.avg)}`}>
                                    {diff > 0 ? '+' : ''}{pct}%
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-sm font-bold text-[#1A2744]">{item.champion.toLocaleString()}</span>
                                  <span className="text-[10px] text-[#7A8599] ml-1">champion</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-xs text-[#7A8599]">{item.avg.toLocaleString()}</span>
                                  <span className="text-[10px] text-[#7A8599] ml-1">avg</span>
                                </div>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden mt-2">
                                <div
                                  className={`h-full rounded-full ${
                                    item.champion >= item.avg ? 'bg-[#5E9A64]' : 'bg-[#D45B5B]'
                                  }`}
                                  style={{ width: `${Math.min((item.champion / Math.max(item.avg * 1.5, 1)) * 100, 100)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
