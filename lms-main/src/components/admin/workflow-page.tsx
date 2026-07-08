'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  ArrowDown,
  ArrowLeftRight,
  Monitor,
  Smartphone,
  BookOpen,
  Film,
  ShieldCheck,
  Award,
  Package,
  Home,
  BarChart3,
  Settings,
  Upload,
  Eye,
  CheckCircle2,
  XCircle,
  Play,
  Users,
  Star,
  TrendingUp,
  Zap,
  MessageSquare,
  Layers,
  GitBranch,
  ChevronDown,
  ChevronUp,
  Clock,
  Sparkles,
} from 'lucide-react';

/* ───────────────────────────────────────────────
   Reusable mini-components
   ─────────────────────────────────────────────── */

function AdminScreen({ title, children, accent = '#5E9A64' }: { title: string; children: React.ReactNode; accent?: string }) {
  return (
    <div className="rounded-2xl border-2 border-[#E8E0D4] bg-white overflow-hidden shadow-sm w-full">
      <div className="flex items-center gap-2 px-3 py-2 bg-[#FFF8ED] border-b border-[#E8E0D4]">
        <div className="flex gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D45B5B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#C49A2A]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#5E9A64]" />
        </div>
        <span className="text-[10px] font-semibold text-[#7A8599] ml-1">{title}</span>
      </div>
      <div className="p-4" style={{ borderTop: `3px solid ${accent}` }}>
        {children}
      </div>
    </div>
  );
}

function ChampionScreen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[28px] border-2 border-[#1A2744] bg-white overflow-hidden shadow-md w-full max-w-[240px] mx-auto relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#1A2744] rounded-b-2xl z-10" />
      <div className="flex items-center justify-center gap-1.5 px-3 py-3 bg-[#FEFBF4]">
        <span className="text-[9px] font-semibold text-[#1A2744]">{title}</span>
      </div>
      <div className="border-t border-[#E8E0D4] p-3 bg-[#FEFBF4] min-h-[100px]">
        {children}
      </div>
      <div className="flex items-center justify-around py-2 px-2 bg-white border-t border-[#E8E0D4]">
        {['Home', 'Learn', 'Reels', 'Catalog', 'Board'].map((tab, i) => (
          <span key={tab} className="text-[8px] font-semibold text-[#7A8599]">{tab}</span>
        ))}
      </div>
    </div>
  );
}

function FlowArrow({ direction = 'right', label }: { direction?: 'right' | 'down' | 'left'; label?: string }) {
  const ArrowIcon = direction === 'down' ? ArrowDown : ArrowRight;
  return (
    <div className={`flex ${direction === 'down' ? 'flex-col items-center py-2' : 'flex-col items-center justify-center px-2'} min-w-[40px]`}>
      <ArrowIcon className="w-5 h-5 text-[#5E9A64]" />
      {label && <span className="text-[9px] font-semibold text-[#5E9A64] mt-0.5 text-center leading-tight">{label}</span>}
    </div>
  );
}

function StepNumber({ num, total }: { num: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-full bg-[#1A2744] text-white flex items-center justify-center text-sm font-bold shrink-0">
        {num}
      </div>
      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#1A2744] to-[#E8E0D4]" />
      <span className="text-[10px] text-[#7A8599] font-semibold">{num} of {total}</span>
    </div>
  );
}

function MiniMetric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-[8px] bg-[#F5EFE3] px-2 py-1.5 text-center">
      <p className="text-xs font-bold" style={{ color }}>{value}</p>
      <p className="text-[8px] text-[#7A8599]">{label}</p>
    </div>
  );
}

/* ───────────────────────────────────────────────
   Main Workflow Page
   ─────────────────────────────────────────────── */

export default function WorkflowPage() {
  const [expandedFlow, setExpandedFlow] = useState<string | null>('learning');

  const toggleFlow = (id: string) => {
    setExpandedFlow(expandedFlow === id ? null : id);
  };

  const flows = [
    {
      id: 'learning',
      title: 'Learning Module Lifecycle',
      description: 'How admin creates and publishes learning content, and how champions consume and complete it.',
      icon: BookOpen,
      color: '#5E9A64',
      tag: 'Core Flow',
    },
    {
      id: 'ugc',
      title: 'UGC Content Submission & Moderation',
      description: 'How champions submit videos, and how admin reviews, approves, or rejects them.',
      icon: ShieldCheck,
      color: '#6BA5C4',
      tag: 'Core Flow',
    },
    {
      id: 'reels',
      title: 'Reel Management & Engagement',
      description: 'How admin manages reels lifecycle, and how champions view and share them.',
      icon: Film,
      color: '#C49A2A',
      tag: 'Core Flow',
    },
    {
      id: 'assessment',
      title: 'Assessment & Rewards Flow',
      description: 'How admin creates assessments and reward rules, and how champions earn XP and badges.',
      icon: Award,
      color: '#8B5FBF',
      tag: 'Gamification',
    },
    {
      id: 'catalog',
      title: 'Product Catalog & Discovery',
      description: 'How admin manages the product catalog with images, and how champions discover and learn about products.',
      icon: Package,
      color: '#D45B5B',
      tag: 'Reference',
    },
    {
      id: 'home',
      title: 'Home Management & Recommendations',
      description: 'How admin sets up home screen recommendations and urgent videos, and how champions see them.',
      icon: Home,
      color: '#1A2744',
      tag: 'Content',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-[10px] bg-[#5E9A64] flex items-center justify-center">
            <GitBranch className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#1A2744]">Admin ↔ Champion Workflow</h2>
            <p className="text-sm text-[#7A8599] mt-0.5">Visual reference of how the Admin Dashboard and Champion App interact end-to-end.</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-bold text-[#1A2744]">LEGEND:</span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-5 rounded-[6px] bg-[#FFF8ED] border border-[#E8E0D4] flex items-center justify-center">
                <Monitor className="w-3 h-3 text-[#5E9A64]" />
              </div>
              <span className="text-[10px] text-[#7A8599] font-medium">Admin Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-8 rounded-[10px] bg-[#FEFBF4] border border-[#1A2744] flex items-center justify-center">
                <Smartphone className="w-2.5 h-2.5 text-[#1A2744]" />
              </div>
              <span className="text-[10px] text-[#7A8599] font-medium">Champion App</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-[#5E9A64]" />
              <span className="text-[10px] text-[#7A8599] font-medium">Data / Action Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4 text-[#6BA5C4]" />
              <span className="text-[10px] text-[#7A8599] font-medium">Two-way Sync</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Architecture Overview */}
      <Card className="bg-gradient-to-br from-[#1A2744] to-[#2D3E5F] border-none rounded-2xl shadow-lg text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#5E9A64]" /> System Architecture Overview
          </h3>
          <p className="text-xs text-[#B0B8C8] mb-5">High-level view of how Admin Dashboard and Champion App relate through shared data.</p>

          <div className="flex flex-col lg:flex-row items-stretch gap-4">
            {/* Admin Side */}
            <div className="flex-1 bg-white/10 rounded-2xl p-5 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Monitor className="w-5 h-5 text-[#5E9A64]" />
                <span className="font-bold text-sm">Admin Dashboard (Web)</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Home, label: 'Home Mgmt' },
                  { icon: BookOpen, label: 'Learning' },
                  { icon: Award, label: 'Assessments' },
                  { icon: Package, label: 'Catalog' },
                  { icon: Film, label: 'Reels' },
                  { icon: ShieldCheck, label: 'UGC' },
                  { icon: BarChart3, label: 'Analytics' },
                  { icon: Settings, label: 'Settings' },
                  { icon: Users, label: 'Champions' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 rounded-[8px] px-2 py-2 text-center">
                    <item.icon className="w-3.5 h-3.5 text-[#5E9A64] mx-auto" />
                    <p className="text-[8px] text-white/80 mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center - Shared Layer */}
            <div className="flex flex-col items-center justify-center gap-3 lg:min-w-[200px]">
              <div className="bg-[#5E9A64]/20 border border-[#5E9A64]/40 rounded-2xl p-4 text-center w-full">
                <Sparkles className="w-5 h-5 text-[#C49A2A] mx-auto mb-2" />
                <p className="text-xs font-bold text-white">Shared Data Layer</p>
                <div className="mt-2 space-y-1">
                  {['Modules', 'Products', 'Reels', 'UGC Videos', 'Assessments', 'XP Rules', 'Leaderboard'].map((item) => (
                    <div key={item} className="bg-white/10 rounded-full px-2 py-0.5 text-[8px] text-white/70">{item}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1 text-[9px] text-[#6BA5C4]">
                <ArrowLeftRight className="w-3 h-3" /> Real-time sync
              </div>
            </div>

            {/* Champion Side */}
            <div className="flex-1 bg-white/10 rounded-2xl p-5 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone className="w-5 h-5 text-[#6BA5C4]" />
                <span className="font-bold text-sm">Champion App (Mobile)</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Home, label: 'Home Feed' },
                  { icon: BookOpen, label: 'Learn' },
                  { icon: Film, label: 'Reels' },
                  { icon: Package, label: 'Catalog' },
                  { icon: TrendingUp, label: 'Leaderboard' },
                  { icon: Star, label: 'Badges' },
                  { icon: Upload, label: 'Create Reel' },
                  { icon: MessageSquare, label: 'Chat Bot' },
                  { icon: Zap, label: 'XP & Rewards' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 rounded-[8px] px-2 py-2 text-center">
                    <item.icon className="w-3.5 h-3.5 text-[#6BA5C4] mx-auto" />
                    <p className="text-[8px] text-white/80 mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flow Sections */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#1A2744] flex items-center gap-2">
          <GitBranch className="w-5 h-5" /> Detailed Workflows
        </h3>

        {flows.map((flow) => {
          const Icon = flow.icon;
          const isExpanded = expandedFlow === flow.id;

          return (
            <Card key={flow.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm overflow-hidden">
              {/* Flow Header - always visible */}
              <button
                onClick={() => toggleFlow(flow.id)}
                className="w-full p-4 flex items-center gap-4 text-left hover:bg-[#F5EFE3]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0" style={{ backgroundColor: `${flow.color}15`, color: flow.color }}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-[#1A2744]">{flow.title}</h4>
                    <Badge variant="secondary" className="text-[9px] px-2 py-0 rounded-full" style={{ backgroundColor: `${flow.color}15`, color: flow.color }}>
                      {flow.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#7A8599] mt-0.5">{flow.description}</p>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#7A8599] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#7A8599] shrink-0" />
                )}
              </button>

              {/* Flow Content - expanded */}
              {isExpanded && (
                <div className="border-t border-[#E8E0D4] p-4 lg:p-6 bg-[#FEFBF4]/50">
                  {flow.id === 'learning' && <LearningFlow />}
                  {flow.id === 'ugc' && <UGCFlow />}
                  {flow.id === 'reels' && <ReelsFlow />}
                  {flow.id === 'assessment' && <AssessmentFlow />}
                  {flow.id === 'catalog' && <CatalogFlow />}
                  {flow.id === 'home' && <HomeFlow />}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   INDIVIDUAL FLOW COMPONENTS
   ═══════════════════════════════════════════════ */

function LearningFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={4} />

      {/* Step 1: Admin creates module */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Learning Modules">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5E9A64]" />
              <span className="text-xs font-bold text-[#1A2744]">Create New Module</span>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2.5 space-y-1.5">
              <p className="text-[10px] text-[#7A8599]">Title: <span className="text-[#1A2744] font-semibold">Mattress Fundamentals 101</span></p>
              <p className="text-[10px] text-[#7A8599]">Type: <span className="text-[#1A2744] font-semibold">Video</span></p>
              <p className="text-[10px] text-[#7A8599]">Category: <span className="text-[#1A2744] font-semibold">Product Knowledge</span></p>
              <p className="text-[10px] text-[#7A8599]">XP Reward: <span className="text-[#C49A2A] font-bold">+50 XP</span></p>
            </div>
            <div className="flex gap-2">
              <span className="badge-draft inline-flex px-2 py-0.5 rounded-full text-[9px] font-semibold">Draft</span>
              <span className="text-[9px] text-[#7A8599]">→</span>
              <span className="badge-published inline-flex px-2 py-0.5 rounded-full text-[9px] font-semibold">Published</span>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#5E9A64] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#5E9A64] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#5E9A64] text-center">Publish<br />Module</span>
        </div>

        <ChampionScreen title="Champion → Learn">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#5E9A64] text-white flex items-center justify-center text-xs font-bold shrink-0">✓</div>
              <div>
                <p className="text-[10px] font-bold text-[#1A2744]">Mattress 101</p>
                <p className="text-[8px] text-[#7A8599]">Product Knowledge • Video</p>
              </div>
            </div>
            <div className="h-1.5 bg-[#F5EFE3] rounded-full overflow-hidden">
              <div className="h-full w-0 bg-[#5E9A64] rounded-full" />
            </div>
            <p className="text-[8px] text-[#7A8599]">+50 XP on completion</p>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={2} total={4} />

      {/* Step 2: Champion completes module */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Learn">
          <div className="space-y-2">
            <div className="bg-[#E6F2E8] rounded-[8px] p-2 text-center">
              <CheckCircle2 className="w-5 h-5 text-[#5E9A64] mx-auto" />
              <p className="text-[10px] font-bold text-[#3D6B42] mt-1">Module Completed!</p>
            </div>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1 text-center">
              <p className="text-[10px] font-bold text-[#C49A2A]">+50 XP Earned</p>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-[#C49A2A]" />
              <span className="text-[8px] text-[#7A8599]">Badge Unlocked: Product Starter</span>
            </div>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#C49A2A] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#C49A2A] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#C49A2A] text-center">Completion<br />Data</span>
        </div>

        <AdminScreen title="Admin → Analytics" accent="#6BA5C4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#6BA5C4]" />
              <span className="text-xs font-bold text-[#1A2744]">Learning Analytics</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <MiniMetric label="Completion" value="82%" color="#5E9A64" />
              <MiniMetric label="Avg Time" value="25 min" color="#6BA5C4" />
              <MiniMetric label="Pass Rate" value="78%" color="#C49A2A" />
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <TrendingUp className="w-3 h-3 text-[#5E9A64]" />
              <span className="text-[#5E9A64] font-semibold">+12% completions this week</span>
            </div>
          </div>
        </AdminScreen>
      </div>

      <StepNumber num={3} total={4} />

      {/* Step 3: Admin creates assessment */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Assessments & Rewards">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#8B5FBF]" />
              <span className="text-xs font-bold text-[#1A2744]">Create Assessment</span>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2.5 space-y-1.5">
              <p className="text-[10px] text-[#7A8599]">Title: <span className="text-[#1A2744] font-semibold">Mattress 101 Quiz</span></p>
              <p className="text-[10px] text-[#7A8599]">Questions: <span className="text-[#1A2744] font-semibold">15 MCQ</span></p>
              <p className="text-[10px] text-[#7A8599]">Pass %: <span className="text-[#1A2744] font-semibold">70%</span></p>
              <p className="text-[10px] text-[#7A8599]">XP Reward: <span className="text-[#C49A2A] font-bold">+50 XP</span></p>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#8B5FBF] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#8B5FBF] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#8B5FBF] text-center">Publish<br />Quiz</span>
        </div>

        <ChampionScreen title="Champion → Quiz">
          <div className="space-y-2">
            <div className="bg-[#E6F2E8] rounded-[8px] p-2">
              <p className="text-[9px] font-bold text-[#3D6B42]">Q: What is the primary material in orthopedic mattresses?</p>
            </div>
            <div className="space-y-1">
              <div className="bg-white border border-[#5E9A64] rounded-[6px] px-2 py-1 text-[8px] text-[#3D6B42] font-semibold">✓ High-density foam</div>
              <div className="bg-[#F5EFE3] rounded-[6px] px-2 py-1 text-[8px] text-[#7A8599]">Spring coil</div>
            </div>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1 text-center">
              <p className="text-[9px] font-bold text-[#C49A2A]">Correct! +50 XP</p>
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={4} total={4} />

      {/* Step 4: Leaderboard updates */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Leaderboard">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 bg-[#FFF6DC] rounded-[6px] px-2 py-1">
              <span className="text-[10px] font-bold text-[#C49A2A]">#1</span>
              <span className="text-[9px] font-semibold text-[#1A2744]">Priya Sharma</span>
              <span className="text-[8px] text-[#C49A2A] ml-auto">4,850 XP</span>
            </div>
            <div className="flex items-center gap-2 bg-[#F5EFE3] rounded-[6px] px-2 py-1">
              <span className="text-[10px] font-bold text-[#7A8599]">#2</span>
              <span className="text-[9px] font-semibold text-[#1A2744]">Vikram Singh</span>
              <span className="text-[8px] text-[#7A8599] ml-auto">4,620 XP</span>
            </div>
            <div className="flex items-center gap-2 bg-[#E6F2E8] rounded-[6px] px-2 py-1 border border-[#5E9A64]/30">
              <span className="text-[10px] font-bold text-[#5E9A64]">#5</span>
              <span className="text-[9px] font-semibold text-[#3D6B42]">You</span>
              <span className="text-[8px] text-[#5E9A64] ml-auto">4,150 XP ↑</span>
            </div>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowLeftRight className="w-5 h-5 text-[#6BA5C4]" />
          <span className="text-[9px] font-semibold text-[#6BA5C4] text-center">Two-way<br />Sync</span>
        </div>

        <AdminScreen title="Admin → Analytics → Champions" accent="#C49A2A">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <MiniMetric label="Total" value="2,847" color="#1A2744" />
              <MiniMetric label="Active" value="2,100" color="#5E9A64" />
              <MiniMetric label="Avg XP" value="1,240" color="#C49A2A" />
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2">
              <p className="text-[9px] font-semibold text-[#1A2744]">Top Champion: Priya Sharma — 4,850 XP</p>
              <p className="text-[8px] text-[#7A8599]">12 badges earned • North Region</p>
            </div>
          </div>
        </AdminScreen>
      </div>
    </div>
  );
}

function UGCFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={3} />

      {/* Step 1: Champion creates & submits reel */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Create Reel">
          <div className="space-y-2">
            <div className="bg-[#1A2744] rounded-[8px] h-16 flex items-center justify-center relative">
              <Upload className="w-5 h-5 text-[#5E9A64]" />
              <div className="absolute bottom-1 left-1 right-1 flex gap-1">
                <span className="bg-[#5E9A64] text-white text-[7px] px-1.5 py-0.5 rounded-full">Record</span>
                <span className="bg-white/20 text-white text-[7px] px-1.5 py-0.5 rounded-full">Upload</span>
              </div>
            </div>
            <div className="bg-[#F5EFE3] rounded-[6px] px-2 py-1">
              <p className="text-[8px] text-[#7A8599]">Language: <span className="text-[#1A2744] font-semibold">Hindi</span></p>
              <p className="text-[8px] text-[#7A8599]">Tags: <span className="text-[#1A2744] font-semibold">ortho, testimonial</span></p>
            </div>
            <div className="bg-[#5E9A64] rounded-full py-1 text-center">
              <span className="text-[9px] text-white font-bold">Submit for Review</span>
            </div>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#6BA5C4] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#6BA5C4] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#6BA5C4] text-center">Submit<br />UGC</span>
        </div>

        <AdminScreen title="Admin → UGC Moderation" accent="#6BA5C4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#6BA5C4]" />
              <span className="text-xs font-bold text-[#1A2744]">New Submission Pending</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <MiniMetric label="Pending" value="5" color="#C49A2A" />
              <MiniMetric label="Review" value="1" color="#6BA5C4" />
              <MiniMetric label="Approved" value="2" color="#5E9A64" />
              <MiniMetric label="Rejected" value="1" color="#D45B5B" />
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2 flex items-center gap-2">
              <Play className="w-4 h-4 text-[#6BA5C4]" />
              <div>
                <p className="text-[10px] font-semibold text-[#1A2744]">My Sleepwell Experience</p>
                <p className="text-[8px] text-[#7A8599]">by Priya Sharma • Hindi • North</p>
              </div>
            </div>
          </div>
        </AdminScreen>
      </div>

      <StepNumber num={2} total={3} />

      {/* Step 2: Admin reviews with scoring */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Review Dialog" accent="#6BA5C4">
          <div className="space-y-3">
            <div className="bg-black rounded-[8px] h-12 flex items-center justify-center">
              <Play className="w-5 h-5 text-white" />
            </div>
            <div className="bg-[#E1EFF6] rounded-[8px] p-2">
              <div className="flex items-center gap-1 mb-1">
                <Eye className="w-3 h-3 text-[#6BA5C4]" />
                <span className="text-[9px] font-bold text-[#1A2744]">Review Parameters</span>
              </div>
              <div className="space-y-1">
                {['Brand Compliance: 9/10', 'Video Quality: 8/10', 'Language: 9/10'].map((s) => (
                  <div key={s} className="flex items-center justify-between text-[8px]">
                    <span className="text-[#7A8599]">{s.split(':')[0]}</span>
                    <span className="text-[#5E9A64] font-bold">{s.split(':')[1]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-[#F5EFE3] rounded-[6px] px-2 py-1">
                <p className="text-[8px] text-[#7A8599]">Language: <span className="text-[#1A2744] font-semibold">Hindi</span> <span className="text-[#5E9A64]">✎ Edit</span></p>
              </div>
              <div className="bg-[#F5EFE3] rounded-[6px] px-2 py-1">
                <p className="text-[8px] text-[#7A8599]">Tags: <span className="text-[#1A2744] font-semibold">ortho, testimonial</span> <span className="text-[#5E9A64]">✎ Edit</span></p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 bg-[#5E9A64] rounded-[8px] py-1.5 text-center">
                <CheckCircle2 className="w-3 h-3 text-white mx-auto" />
                <span className="text-[8px] text-white font-bold">Approve</span>
              </div>
              <div className="flex-1 bg-[#FDE8E8] rounded-[8px] py-1.5 text-center">
                <XCircle className="w-3 h-3 text-[#D45B5B] mx-auto" />
                <span className="text-[8px] text-[#D45B5B] font-bold">Reject</span>
              </div>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#5E9A64] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#5E9A64] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#5E9A64] text-center">Approve<br />+ 200 XP</span>
        </div>

        <ChampionScreen title="Champion → Notification">
          <div className="space-y-2">
            <div className="bg-[#E6F2E8] rounded-[8px] p-2 text-center">
              <CheckCircle2 className="w-5 h-5 text-[#5E9A64] mx-auto" />
              <p className="text-[10px] font-bold text-[#3D6B42] mt-1">UGC Approved!</p>
              <p className="text-[8px] text-[#7A8599]">Your reel is now live</p>
            </div>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1 text-center">
              <p className="text-[9px] font-bold text-[#C49A2A]">+200 XP Earned!</p>
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={3} total={3} />

      {/* Step 3: Reel published on Champion app */}
      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Reel Management" accent="#C49A2A">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C49A2A]" />
              <span className="text-xs font-bold text-[#1A2744]">Approved Reel → Published</span>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2 flex items-center gap-2">
              <div className="w-10 h-7 bg-[#1A2744] rounded-[4px] flex items-center justify-center">
                <Play className="w-3 h-3 text-white" />
              </div>
              <div>
                <p className="text-[9px] font-semibold text-[#1A2744]">My Sleepwell Experience</p>
                <p className="text-[8px] text-[#7A8599]">Status: Published • 2,450 views</p>
              </div>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#C49A2A] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#C49A2A] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#C49A2A] text-center">Publish<br />Reel</span>
        </div>

        <ChampionScreen title="Champion → Reels Feed">
          <div className="space-y-2">
            <div className="bg-[#1A2744] rounded-[8px] h-20 relative">
              <div className="absolute bottom-1 left-1.5 right-1.5">
                <p className="text-[8px] text-white font-semibold">My Sleepwell Experience</p>
                <p className="text-[7px] text-white/70">Priya Sharma • North</p>
              </div>
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex flex-col gap-2 items-center">
                <span className="text-[7px] text-white">♥ 42</span>
                <span className="text-[7px] text-white">↗ 12</span>
              </div>
            </div>
          </div>
        </ChampionScreen>
      </div>
    </div>
  );
}

function ReelsFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={3} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Reel Management">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C49A2A]" />
              <span className="text-xs font-bold text-[#1A2744]">Upload & Schedule Reel</span>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2.5 space-y-1.5">
              <p className="text-[10px] text-[#7A8599]">Title: <span className="text-[#1A2744] font-semibold">Ortho Pro Feature Walkthrough</span></p>
              <p className="text-[10px] text-[#7A8599]">Category: <span className="text-[#1A2744] font-semibold">Product Demo</span></p>
              <p className="text-[10px] text-[#7A8599]">Language: <span className="text-[#1A2744] font-semibold">Hindi</span></p>
              <p className="text-[10px] text-[#7A8599]">Tags: <span className="text-[#1A2744] font-semibold">ortho, demo</span></p>
            </div>
            <div className="flex items-center gap-1.5 text-[9px]">
              {['Draft', 'Pending', 'Approved', 'Published'].map((s, i) => (
                <React.Fragment key={s}>
                  <span className={i === 3 ? 'badge-published px-1.5 py-0.5 rounded-full text-[8px] font-semibold' : i === 0 ? 'badge-draft px-1.5 py-0.5 rounded-full text-[8px] font-semibold' : 'text-[#7A8599]'}>{s}</span>
                  {i < 3 && <span className="text-[#7A8599]">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#C49A2A] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#C49A2A] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#C49A2A] text-center">Publish<br />Reel</span>
        </div>

        <ChampionScreen title="Champion → Reels Feed">
          <div className="space-y-2">
            <div className="bg-[#1A2744] rounded-[8px] h-16 relative">
              <Play className="w-5 h-5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-1 left-1.5">
                <p className="text-[8px] text-white font-semibold">Ortho Pro Feature</p>
                <p className="text-[7px] text-[#C49A2A]">#ortho #demo</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px]">
              <span className="text-[#7A8599]">♥ 340 likes</span>
              <span className="text-[#7A8599]">↗ 62 shares</span>
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={2} total={3} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Share Reel">
          <div className="space-y-2">
            <p className="text-[9px] font-bold text-[#1A2744]">Share via</p>
            <div className="flex gap-1.5">
              {['WA', 'TG', 'IG', 'Copy'].map((s) => (
                <div key={s} className="w-7 h-7 rounded-full bg-[#F5EFE3] flex items-center justify-center text-[7px] font-bold text-[#1A2744]">{s}</div>
              ))}
            </div>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1 text-center">
              <p className="text-[8px] font-bold text-[#C49A2A]">+15 XP per share (max 3x/day)</p>
            </div>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#5E9A64] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#5E9A64] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#5E9A64] text-center">Engagement<br />Data</span>
        </div>

        <AdminScreen title="Admin → Analytics → Reels" accent="#C49A2A">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <MiniMetric label="Views" value="2,450" color="#6BA5C4" />
              <MiniMetric label="Likes" value="340" color="#D45B5B" />
              <MiniMetric label="Shares" value="62" color="#5E9A64" />
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <TrendingUp className="w-3 h-3 text-[#5E9A64]" />
              <span className="text-[#5E9A64] font-semibold">Top performing: Ortho Pro Walkthrough</span>
            </div>
          </div>
        </AdminScreen>
      </div>

      <StepNumber num={3} total={3} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Reel Management">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#7A8599]" />
              <span className="text-xs font-bold text-[#1A2744]">Lifecycle Management</span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px]">
              {['Draft', 'Pending', 'Approved', 'Published', 'Archived'].map((s, i) => (
                <React.Fragment key={s}>
                  <span className={s === 'Published' ? 'badge-published px-1.5 py-0.5 rounded-full text-[8px] font-semibold' : s === 'Archived' ? 'badge-archived px-1.5 py-0.5 rounded-full text-[8px] font-semibold' : 'text-[#7A8599] px-1'}>{s}</span>
                  {i < 4 && <span className="text-[#7A8599]">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowLeftRight className="w-5 h-5 text-[#6BA5C4]" />
          <span className="text-[9px] font-semibold text-[#6BA5C4] text-center">Status<br />Sync</span>
        </div>

        <ChampionScreen title="Champion → Reels Feed">
          <div className="space-y-1.5">
            <p className="text-[8px] text-[#7A8599] italic">When archived, reel disappears from feed</p>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2 text-center">
              <p className="text-[9px] font-semibold text-[#1A2744]">Updated reels list</p>
              <p className="text-[8px] text-[#7A8599]">Only active reels shown</p>
            </div>
          </div>
        </ChampionScreen>
      </div>
    </div>
  );
}

function AssessmentFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Assessments & Rewards">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#8B5FBF]" />
              <span className="text-xs font-bold text-[#1A2744]">XP & Reward Rules</span>
            </div>
            <div className="space-y-1">
              {[
                { action: 'Complete module', xp: '+50', rp: '5 pts' },
                { action: 'Pass assessment', xp: '+30', rp: '3 pts' },
                { action: 'Submit UGC reel', xp: '+100', rp: '10 pts' },
                { action: 'UGC reel approved', xp: '+200', rp: '20 pts' },
                { action: 'Daily login streak', xp: '+75', rp: '8 pts' },
              ].map((r) => (
                <div key={r.action} className="flex items-center justify-between bg-[#F5EFE3] rounded-[6px] px-2 py-1">
                  <span className="text-[9px] text-[#1A2744]">{r.action}</span>
                  <div className="flex gap-2">
                    <span className="text-[8px] font-bold text-[#C49A2A]">{r.xp}</span>
                    <span className="text-[8px] text-[#7A8599]">{r.rp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowLeftRight className="w-5 h-5 text-[#8B5FBF]" />
          <span className="text-[9px] font-semibold text-[#8B5FBF] text-center">XP Rules<br />Apply</span>
        </div>

        <ChampionScreen title="Champion → Profile & XP">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#5E9A64] text-white flex items-center justify-center text-[10px] font-bold">PS</div>
              <div>
                <p className="text-[10px] font-bold text-[#1A2744]">Priya Sharma</p>
                <p className="text-[8px] text-[#7A8599]">North Region</p>
              </div>
            </div>
            <div className="bg-[#FFF6DC] rounded-[8px] p-2 text-center">
              <p className="text-sm font-bold text-[#C49A2A]">4,850 XP</p>
              <p className="text-[8px] text-[#7A8599]">12 Badges • Gold Tier</p>
            </div>
            <div className="flex gap-1.5">
              {['🥇', '🎯', '📚', '🎬'].map((b, i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-[#FFF6DC] border-2 border-[#C49A2A] flex items-center justify-center text-[10px]">{b}</div>
              ))}
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={2} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Quiz Result">
          <div className="space-y-2 text-center">
            <div className="text-lg">🎉</div>
            <p className="text-[11px] font-bold text-[#3D6B42]">Assessment Passed!</p>
            <p className="text-[9px] text-[#7A8599]">Score: 85% • Correct: 13/15</p>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1">
              <p className="text-[10px] font-bold text-[#C49A2A]">+50 XP Earned</p>
            </div>
            <p className="text-[8px] text-[#7A8599]">New badge: Product Expert 🏆</p>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#5E9A64] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#5E9A64] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#5E9A64] text-center">Results<br />Tracked</span>
        </div>

        <AdminScreen title="Admin → Analytics → Learning" accent="#5E9A64">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <MiniMetric label="Pass Rate" value="78%" color="#5E9A64" />
              <MiniMetric label="Avg Score" value="72%" color="#6BA5C4" />
              <MiniMetric label="Attempts" value="1,240" color="#C49A2A" />
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2">
              <p className="text-[9px] font-semibold text-[#1A2744]">Quiz: Mattress 101</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1.5 bg-[#E8E0D4] rounded-full"><div className="h-full w-[78%] bg-[#5E9A64] rounded-full" /></div>
                <span className="text-[8px] text-[#5E9A64] font-bold">78%</span>
              </div>
            </div>
          </div>
        </AdminScreen>
      </div>
    </div>
  );
}

function CatalogFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Product Catalog">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#D45B5B]" />
              <span className="text-xs font-bold text-[#1A2744]">Add / Edit Product</span>
            </div>
            <div className="flex gap-2">
              <div className="w-16 h-12 bg-[#F5EFE3] rounded-[6px] flex items-center justify-center">
                <span className="text-[8px] text-[#7A8599]">📸 Image 1</span>
              </div>
              <div className="w-16 h-12 bg-[#F5EFE3] rounded-[6px] flex items-center justify-center border-2 border-dashed border-[#E8E0D4]">
                <span className="text-[8px] text-[#7A8599]">+ Upload</span>
              </div>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2.5 space-y-1">
              <p className="text-[10px] font-semibold text-[#1A2744]">Sleepwell Ortho Pro</p>
              <p className="text-[9px] text-[#7A8599]">Orthopedic • Premium • ₹25K-45K</p>
              <p className="text-[9px] text-[#7A8599]">Features: 5-zone support, Anti-microbial...</p>
              <p className="text-[9px] text-[#C49A2A] font-semibold">Tags: ortho, premium, back-pain</p>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#D45B5B] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#D45B5B] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#D45B5B] text-center">Product<br />Live</span>
        </div>

        <ChampionScreen title="Champion → Catalog">
          <div className="space-y-2">
            <div className="bg-[#F5EFE3] rounded-[6px] h-14 flex items-center justify-center">
              <span className="text-[8px] text-[#7A8599]">Product Image</span>
            </div>
            <p className="text-[10px] font-bold text-[#1A2744]">Sleepwell Ortho Pro</p>
            <p className="text-[8px] text-[#7A8599]">₹25,000 - ₹45,000 • Firm</p>
            <div className="flex items-center gap-1">
              <div className="h-1 flex-1 bg-gradient-to-r from-[#6BA5C4] via-[#5E9A64] via-[#C49A2A] to-[#D45B5B] rounded-full relative">
                <div className="absolute left-[75%] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-[#1A2744] rounded-full" />
              </div>
            </div>
            <div className="flex gap-1">
              <span className="bg-[#F5EFE3] text-[#7A8599] text-[7px] px-1.5 py-0.5 rounded-full">ortho</span>
              <span className="bg-[#F5EFE3] text-[#7A8599] text-[7px] px-1.5 py-0.5 rounded-full">premium</span>
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={2} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Product Detail">
          <div className="space-y-2">
            <p className="text-[9px] font-bold text-[#1A2744]">Features</p>
            {['5-zone support', 'High-density foam', '10-year warranty'].map((f) => (
              <div key={f} className="flex items-center gap-1 text-[8px] text-[#7A8599]">
                <span className="w-1 h-1 rounded-full bg-[#5E9A64]" /> {f}
              </div>
            ))}
            <p className="text-[9px] font-bold text-[#1A2744] mt-1">Selling Pitch</p>
            <p className="text-[8px] text-[#7A8599]">Doctor-recommended orthopedic support for a healthier spine.</p>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#6BA5C4] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#6BA5C4] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#6BA5C4] text-center">View<br />Analytics</span>
        </div>

        <AdminScreen title="Admin → Analytics → Catalog" accent="#D45B5B">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <MiniMetric label="Views" value="4,520" color="#6BA5C4" />
              <MiniMetric label="Top Search" value="ortho" color="#C49A2A" />
              <MiniMetric label="Products" value="8" color="#5E9A64" />
            </div>
            <p className="text-[9px] text-[#7A8599]">Top viewed: Ortho Pro (4,520), DreamLite (3,890), Spine Guard (2,650)</p>
          </div>
        </AdminScreen>
      </div>
    </div>
  );
}

function HomeFlow() {
  return (
    <div className="space-y-8">
      <StepNumber num={1} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <AdminScreen title="Admin → Home Management">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Home className="w-4 h-4 text-[#1A2744]" />
              <span className="text-xs font-bold text-[#1A2744]">Manage Home Screen</span>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2.5 space-y-1.5">
              <p className="text-[10px] font-semibold text-[#1A2744]">Recommendations</p>
              <p className="text-[9px] text-[#7A8599]">New Ortho Pro Launch Training → All Champions</p>
              <p className="text-[9px] text-[#7A8599]">Summer Sale Pitch Tips → Tier 2+</p>
            </div>
            <div className="bg-[#FDE8E8] rounded-[8px] p-2.5 space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="badge-critical inline-flex px-1.5 py-0.5 rounded-full text-[8px] font-semibold">Critical</span>
                <span className="text-[9px] font-semibold text-[#D45B5B]">Urgent Video</span>
              </div>
              <p className="text-[9px] text-[#7A8599]">Product Recall: DreamLite Supreme</p>
              <p className="text-[8px] text-[#7A8599]">Pinned • Live • 2026-06-02 to 06-09</p>
            </div>
          </div>
        </AdminScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#1A2744] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#1A2744] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#1A2744] text-center">Push<br />Content</span>
        </div>

        <ChampionScreen title="Champion → Home Feed">
          <div className="space-y-2">
            <div className="bg-[#FDE8E8] rounded-[8px] p-2 border border-[#D45B5B]/30">
              <div className="flex items-center gap-1 mb-1">
                <span className="bg-[#D45B5B] text-white text-[7px] px-1 py-0.5 rounded-full font-bold">URGENT</span>
              </div>
              <p className="text-[9px] font-semibold text-[#1A2744]">Product Recall: DreamLite</p>
              <p className="text-[7px] text-[#7A8599]">Watch now • +10 XP</p>
            </div>
            <div className="bg-[#E6F2E8] rounded-[8px] p-2">
              <p className="text-[9px] font-semibold text-[#3D6B42]">Recommended for You</p>
              <p className="text-[8px] text-[#7A8599]">Ortho Pro Launch Training</p>
            </div>
          </div>
        </ChampionScreen>
      </div>

      <StepNumber num={2} total={2} />

      <div className="flex flex-col lg:flex-row items-start gap-4">
        <ChampionScreen title="Champion → Watch Video">
          <div className="space-y-2">
            <div className="bg-[#1A2744] rounded-[8px] h-12 flex items-center justify-center">
              <Play className="w-4 h-4 text-white" />
            </div>
            <div className="bg-[#FFF6DC] rounded-full px-2 py-1 text-center">
              <p className="text-[8px] font-bold text-[#C49A2A]">+10 XP for watching</p>
            </div>
          </div>
        </ChampionScreen>

        <div className="flex lg:flex-col items-center justify-center py-2 lg:py-0 lg:px-2">
          <ArrowRight className="w-5 h-5 text-[#5E9A64] lg:hidden" />
          <ArrowDown className="w-5 h-5 text-[#5E9A64] hidden lg:block" />
          <span className="text-[9px] font-semibold text-[#5E9A64] text-center">View<br />Stats</span>
        </div>

        <AdminScreen title="Admin → Home Management" accent="#1A2744">
          <div className="space-y-2">
            <div className="bg-[#F5EFE3] rounded-[8px] p-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-[#1A2744]">Urgent Video Views</span>
                <span className="text-[9px] font-bold text-[#5E9A64]">1,240</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[9px] text-[#7A8599]">Completion Rate</span>
                <span className="text-[9px] font-bold text-[#6BA5C4]">87%</span>
              </div>
            </div>
            <div className="bg-[#F5EFE3] rounded-[8px] p-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-[#1A2744]">Recommendation CTR</span>
                <span className="text-[9px] font-bold text-[#C49A2A]">34%</span>
              </div>
            </div>
          </div>
        </AdminScreen>
      </div>
    </div>
  );
}
