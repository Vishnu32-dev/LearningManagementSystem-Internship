'use client';

import React, { useState } from 'react';
import Sidebar, { type PageId } from '@/components/admin/sidebar';
import DashboardOverview from '@/components/admin/dashboard-overview';
import HomeManagement from '@/components/admin/home-management';
import LearningModules from '@/components/admin/learning-modules';
import AssessmentsRewards from '@/components/admin/assessments-rewards';
import ProductCatalog from '@/components/admin/product-catalog';
import ReelManagement from '@/components/admin/reel-management';
import UGCModeration from '@/components/admin/ugc-moderation';
import VideoLibrary from '@/components/admin/video-library';
import Champions from '@/components/admin/champions';
import Notifications from '@/components/admin/notifications';
import Analytics from '@/components/admin/analytics';
import Settings from '@/components/admin/settings';
import WorkflowPage from '@/components/admin/workflow-page';
import AssetLibrary from '@/components/admin/asset-library';
import QuestionBank from '@/components/admin/question-bank';
import QuestionPools from '@/components/admin/question-pools';
import TemplateBuilder from '@/components/admin/template-builder';
import SectionBuilder from '@/components/admin/section-builder';
import ModuleBuilder from '@/components/admin/module-builder';
import LearningPathBuilder from '@/components/admin/learning-path-builder';
import RulesEngine from '@/components/admin/rules-engine';
import { Bell, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const pageTitles: Record<PageId, string> = {
  dashboard: 'Dashboard',
  home: 'Home Management',
  learning: 'Learning Modules',
  assessments: 'Assessments & Rewards',
  products: 'Product Catalog',
  reels: 'Reel Management',
  ugc: 'UGC Moderation',
  videos: 'Video Library',
  champions: 'Champions',
  notifications: 'Notifications',
  analytics: 'Analytics',
  settings: 'Settings',
  workflow: 'Workflow',
  'asset-library': 'Asset Library',
  'question-bank': 'Question Bank',
  'question-pools': 'Question Pools',
  'template-builder': 'Template Builder',
  'section-builder': 'Section Builder',
  'module-builder': 'Module Builder',
  'learning-path-builder': 'Learning Path Builder',
  'rules-engine': 'Rules Engine',
};

export default function Home() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardOverview />;
      case 'home': return <HomeManagement />;
      case 'learning': return <LearningModules />;
      case 'assessments': return <AssessmentsRewards />;
      case 'products': return <ProductCatalog />;
      case 'reels': return <ReelManagement />;
      case 'ugc': return <UGCModeration />;
      case 'videos': return <VideoLibrary />;
      case 'champions': return <Champions />;
      case 'notifications': return <Notifications />;
      case 'analytics': return <Analytics />;
      case 'settings': return <Settings />;
      case 'workflow': return <WorkflowPage />;
      case 'asset-library': return <AssetLibrary />;
      case 'question-bank': return <QuestionBank />;
      case 'question-pools': return <QuestionPools />;
      case 'template-builder': return <TemplateBuilder />;
      case 'section-builder': return <SectionBuilder />;
      case 'module-builder': return <ModuleBuilder />;
      case 'learning-path-builder': return <LearningPathBuilder />;
      case 'rules-engine': return <RulesEngine />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FEFBF4]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar activePage={activePage} onNavigate={(page) => { setActivePage(page); setMobileSidebarOpen(false); }} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-[260px] shrink-0">
            <Sidebar activePage={activePage} onNavigate={(page) => { setActivePage(page); setMobileSidebarOpen(false); }} />
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-40 bg-[#FEFBF4]/90 backdrop-blur-sm border-b border-[#E8E0D4] px-4 lg:px-6 h-14 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-8 w-8"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu className="w-5 h-5 text-[#1A2744]" />
            </Button>
            <div className="flex items-center gap-2 text-sm text-[#7A8599]">
              <span className="text-[#1A2744] font-medium">Super Admin</span>
              <span>/</span>
              <span>{pageTitles[activePage]}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative h-9 w-9 hover:bg-[#F5EFE3] rounded-[10px]">
              <Bell className="w-4.5 h-4.5 text-[#7A8599]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D45B5B]" />
            </Button>
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-[#5E9A64] text-white text-xs font-semibold">SA</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-[#1A2744]">Super Admin</p>
                <p className="text-[10px] text-[#7A8599]">admin@sleepwell.com</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
