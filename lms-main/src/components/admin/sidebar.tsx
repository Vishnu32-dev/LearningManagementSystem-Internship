'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Home,
  BookOpen,
  Award,
  Package,
  Film,
  ShieldCheck,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Moon,
  GitBranch,
  Video,
  Users,
  Bell,
  FolderOpen,
  HelpCircle,
  Database,
  Layout,
  Layers,
  Puzzle,
  Route,
  Sliders,
} from 'lucide-react';

export type PageId =
  | 'dashboard'
  | 'home'
  | 'learning'
  | 'assessments'
  | 'products'
  | 'reels'
  | 'ugc'
  | 'videos'
  | 'champions'
  | 'notifications'
  | 'analytics'
  | 'settings'
  | 'workflow'
  // CMS
  | 'asset-library'
  | 'question-bank'
  | 'question-pools'
  | 'template-builder'
  | 'section-builder'
  | 'module-builder'
  | 'learning-path-builder'
  | 'rules-engine';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const navSections: { label: string; items: { id: PageId; label: string; icon: React.ElementType }[] }[] = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Content',
    items: [
      { id: 'home', label: 'Home Management', icon: Home },
      { id: 'learning', label: 'Learning Modules', icon: BookOpen },
      { id: 'assessments', label: 'Assessments & Rewards', icon: Award },
      { id: 'videos', label: 'Video Library', icon: Video },
      { id: 'products', label: 'Product Catalog', icon: Package },
      { id: 'reels', label: 'Reel Management', icon: Film },
    ],
  },
  {
    label: 'CMS',
    items: [
      { id: 'asset-library', label: 'Asset Library', icon: FolderOpen },
      { id: 'question-bank', label: 'Question Bank', icon: HelpCircle },
      { id: 'question-pools', label: 'Question Pools', icon: Database },
      { id: 'template-builder', label: 'Template Builder', icon: Layout },
      { id: 'section-builder', label: 'Section Builder', icon: Layers },
      { id: 'module-builder', label: 'Module Builder', icon: Puzzle },
      { id: 'learning-path-builder', label: 'Learning Paths', icon: Route },
      { id: 'rules-engine', label: 'Rules Engine', icon: Sliders },
    ],
  },
  {
    label: 'Community',
    items: [
      { id: 'ugc', label: 'UGC Moderation', icon: ShieldCheck },
      { id: 'champions', label: 'Champions', icon: Users },
      { id: 'notifications', label: 'Notifications', icon: Bell },
    ],
  },
  {
    label: 'Insights',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'workflow', label: 'Workflow', icon: GitBranch },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out',
        'bg-[#1A2744] text-[#E8E0D4]',
        collapsed ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-[#2D3E5F] shrink-0">
        <div className="flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#5E9A64] shrink-0">
          <Moon className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-bold text-white leading-tight truncate">Sleepwell</h1>
            <p className="text-[10px] text-[#7A8599] leading-tight truncate">Super Admin Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {navSections.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#4A5B7A]">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={cn(
                      'w-full flex items-center gap-3 rounded-[10px] px-3 py-2 text-sm font-medium transition-colors duration-150',
                      'hover:bg-[#2D3E5F]',
                      isActive
                        ? 'bg-[#5E9A64] text-white hover:bg-[#5E9A64]'
                        : 'text-[#B0B8C8]'
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className={cn('w-5 h-5 shrink-0', isActive ? 'text-white' : 'text-[#7A8599]')} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-[#2D3E5F] p-3 shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 rounded-[10px] py-2 text-[#7A8599] hover:text-white hover:bg-[#2D3E5F] transition-colors duration-150"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-xs font-medium">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
