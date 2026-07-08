'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  BookOpen,
  TrendingUp,
  Zap,
  Film,
  Clock,
  ArrowUpRight,
  Plus,
  Upload,
  CheckCircle,
  Wifi,
  Video,
  CalendarClock,
  AlertTriangle,
  Activity,
  Radio,
  Play,
  BarChart3,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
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
  dashboardMetrics,
  weeklyModulesCompleted,
  dailyActiveUsers,
  contentStatusBreakdown,
  recentActivity,
  schedulerStatus,
} from './data';

const metricCards = [
  { label: 'Total Champions', value: dashboardMetrics.totalChampions.toLocaleString(), icon: Users, color: '#5E9A64', bgColor: '#E6F2E8', change: '+12%' },
  { label: 'Active Modules', value: dashboardMetrics.activeModules.toString(), icon: BookOpen, color: '#6BA5C4', bgColor: '#E1EFF6', change: '+3' },
  { label: 'Completion Rate', value: `${dashboardMetrics.completionRate}%`, icon: TrendingUp, color: '#C49A2A', bgColor: '#FFF6DC', change: '+5.2%' },
  { label: 'Avg XP', value: dashboardMetrics.avgXP.toLocaleString(), icon: Zap, color: '#8B5FBF', bgColor: '#F0E6F8', change: '+8%' },
  { label: 'Reels Published', value: dashboardMetrics.reelsPublished.toString(), icon: Film, color: '#5E9A64', bgColor: '#E6F2E8', change: '+24' },
  { label: 'UGC Pending', value: dashboardMetrics.ugcPending.toString(), icon: Clock, color: '#D45B5B', bgColor: '#FDE8E8', change: 'Needs review' },
];

const barChartConfig: ChartConfig = {
  completed: {
    label: 'Modules Completed',
    color: '#5E9A64',
  },
};

const lineChartConfig: ChartConfig = {
  users: {
    label: 'Active Users',
    color: '#6BA5C4',
  },
};

const pieChartConfig: ChartConfig = {
  Published: { label: 'Published', color: '#5E9A64' },
  Draft: { label: 'Draft', color: '#7A8599' },
  Scheduled: { label: 'Scheduled', color: '#6BA5C4' },
  'In Review': { label: 'In Review', color: '#C49A2A' },
  Archived: { label: 'Archived', color: '#E8E0D4' },
};

const activityTypeIcon: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  learning: { icon: BookOpen, color: '#5E9A64', bg: '#E6F2E8' },
  ugc: { icon: Video, color: '#6BA5C4', bg: '#E1EFF6' },
  reward: { icon: Zap, color: '#C49A2A', bg: '#FFF6DC' },
  assessment: { icon: CheckCircle, color: '#8B5FBF', bg: '#F0E6F8' },
  reel: { icon: Film, color: '#5E9A64', bg: '#E6F2E8' },
};

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Dashboard Overview</h2>
        <p className="text-sm text-[#7A8599] mt-1">Welcome back! Here&apos;s what&apos;s happening with your LMS portal.</p>
      </div>

      {/* Real-Time Signals */}
      <Card className="bg-[#1A2744] border-none rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Radio className="w-4 h-4 text-[#5E9A64] animate-pulse" />
            <span className="text-xs font-semibold text-[#E8E0D4] uppercase tracking-wider">Real-Time Signals</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#2D3E5F] rounded-xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-[10px] bg-[#5E9A64]/20 flex items-center justify-center shrink-0">
                <Wifi className="w-4 h-4 text-[#5E9A64]" />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{dashboardMetrics.liveChampions}</p>
                <p className="text-[10px] text-[#7A8599]">Champions Online</p>
              </div>
            </div>
            <div className="bg-[#2D3E5F] rounded-xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-[10px] bg-[#6BA5C4]/20 flex items-center justify-center shrink-0">
                <Play className="w-4 h-4 text-[#6BA5C4]" />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{dashboardMetrics.videosProcessing}</p>
                <p className="text-[10px] text-[#7A8599]">Videos Processing</p>
              </div>
            </div>
            <div className="bg-[#2D3E5F] rounded-xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-[10px] bg-[#C49A2A]/20 flex items-center justify-center shrink-0">
                <CalendarClock className="w-4 h-4 text-[#C49A2A]" />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{dashboardMetrics.scheduledItems}</p>
                <p className="text-[10px] text-[#7A8599]">Scheduled Items</p>
              </div>
            </div>
            <div className="bg-[#2D3E5F] rounded-xl p-3 flex items-center gap-3 border border-[#D45B5B]/30">
              <div className="w-9 h-9 rounded-[10px] bg-[#D45B5B]/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-[#D45B5B]" />
              </div>
              <div>
                <p className="text-xl font-bold text-[#D45B5B]">{dashboardMetrics.failedSchedulers}</p>
                <p className="text-[10px] text-[#D45B5B]/80">Failed Schedulers</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricCards.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wider">{metric.label}</p>
                    <p className="text-2xl font-bold text-[#1A2744]">{metric.value}</p>
                    <p className="text-xs font-medium" style={{ color: metric.color }}>
                      <ArrowUpRight className="w-3 h-3 inline mr-1" />
                      {metric.change}
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-center w-11 h-11 rounded-[10px]"
                    style={{ backgroundColor: metric.bgColor }}
                  >
                    <Icon className="w-5 h-5" style={{ color: metric.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Learning Engagement Bar Chart */}
        <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1A2744]">Learning Engagement</CardTitle>
            <p className="text-xs text-[#7A8599]">Modules completed per week</p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barChartConfig} className="h-[240px] w-full">
              <BarChart data={weeklyModulesCompleted} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#7A8599' }} />
                <YAxis tick={{ fontSize: 11, fill: '#7A8599' }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="completed" fill="var(--color-completed)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Champion Activity Line Chart */}
        <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1A2744]">Champion Activity</CardTitle>
            <p className="text-xs text-[#7A8599]">Daily active users this week</p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={lineChartConfig} className="h-[240px] w-full">
              <LineChart data={dailyActiveUsers} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#7A8599' }} />
                <YAxis tick={{ fontSize: 11, fill: '#7A8599' }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="var(--color-users)"
                  strokeWidth={2.5}
                  dot={{ fill: 'var(--color-users)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Pie Chart + Activity Feed + Scheduler Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Content Status Pie */}
        <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1A2744]">Content Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={pieChartConfig} className="h-[200px] w-full">
              <PieChart>
                <Pie
                  data={contentStatusBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                >
                  {contentStatusBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Activity Feed */}
        <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1A2744]">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
              {recentActivity.map((activity) => {
                const typeInfo = activityTypeIcon[activity.type] || activityTypeIcon.learning;
                const TypeIcon = typeInfo.icon;
                return (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: typeInfo.bg }}
                    >
                      <TypeIcon className="w-3.5 h-3.5" style={{ color: typeInfo.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#1A2744]">
                        <span className="font-semibold">{activity.user}</span>{' '}
                        {activity.action}{' '}
                        <span className="font-medium text-[#5E9A64]">{activity.target}</span>
                      </p>
                      <p className="text-[10px] text-[#7A8599] mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Scheduler Status */}
        <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1A2744]">Scheduler Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {schedulerStatus.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-2 rounded-xl bg-white/60 border border-[#E8E0D4]/50">
                  <div className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 ${
                    item.status === 'Missed' ? 'bg-[#D45B5B]/10' : 'bg-[#C49A2A]/10'
                  }`}>
                    <CalendarClock className={`w-4 h-4 ${
                      item.status === 'Missed' ? 'text-[#D45B5B]' : 'text-[#C49A2A]'
                    }`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#1A2744] truncate">{item.item}</p>
                    <p className="text-[10px] text-[#7A8599]">{item.scheduledAt} · {item.action}</p>
                  </div>
                  <Badge className={`shrink-0 text-[9px] px-1.5 py-0 h-5 rounded-full ${
                    item.status === 'Missed'
                      ? 'bg-[#FDE8E8] text-[#D45B5B] hover:bg-[#FDE8E8]'
                      : 'bg-[#FFF6DC] text-[#C49A2A] hover:bg-[#FFF6DC]'
                  }`}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#1A2744]">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Button className="w-full justify-start gap-2 bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-11">
              <Plus className="w-4 h-4" /> Add Learning Module
            </Button>
            <Button className="w-full justify-start gap-2 bg-[#6BA5C4] hover:bg-[#5A8FA8] text-white rounded-[10px] h-11">
              <Upload className="w-4 h-4" /> Upload Reel
            </Button>
            <Button className="w-full justify-start gap-2 bg-[#C49A2A] hover:bg-[#A88325] text-white rounded-[10px] h-11">
              <CheckCircle className="w-4 h-4" /> Review UGC
            </Button>
            <Button className="w-full justify-start gap-2 bg-[#1A2744] hover:bg-[#2D3E5F] text-white rounded-[10px] h-11">
              <BarChart3 className="w-4 h-4" /> View Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
