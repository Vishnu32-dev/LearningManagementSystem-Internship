'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Award,
  Zap,
  Star,
  HelpCircle,
  Brain,
  ListChecks,
  ClipboardList,
  ToggleLeft,
  Timer,
  Shield,
  AlertTriangle,
  Gift,
  Package,
  Tag,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  assessments,
  type Assessment,
  xpRules,
  type XPRule,
  rewardCatalog,
  type RewardCatalogItem,
  learningModules,
} from './data';

const typeBadgeClass: Record<string, string> = {
  MCQ: 'bg-[#E1EFF6] text-[#6BA5C4]',
  'True/False': 'bg-[#E6F2E8] text-[#5E9A64]',
  Scenario: 'bg-[#F0E6F8] text-[#8B5FBF]',
  Flashcard: 'bg-[#FFF6DC] text-[#C49A2A]',
  Quiz: 'bg-[#E0F5F3] text-[#3D9B8F]',
};

const statusBadgeClass: Record<string, string> = {
  Active: 'bg-[#E6F2E8] text-[#5E9A64]',
  Draft: 'bg-[#F5EFE3] text-[#7A8599]',
  Archived: 'bg-[#E8E0D4] text-[#7A8599]',
};

const categoryBadgeClass: Record<string, string> = {
  Voucher: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Merchandise: 'bg-[#E6F2E8] text-[#5E9A64]',
  Digital: 'bg-[#FFF6DC] text-[#C49A2A]',
};

export default function AssessmentsRewards() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('assessments');
  const [searchAssess, setSearchAssess] = useState('');
  const [searchXp, setSearchXp] = useState('');
  const [searchReward, setSearchReward] = useState('');

  // Assessment state
  const [assessData, setAssessData] = useState<Assessment[]>(assessments);
  const [assessDialogOpen, setAssessDialogOpen] = useState(false);
  const [editingAssess, setEditingAssess] = useState<Assessment | null>(null);
  const [assessForm, setAssessForm] = useState<{
    title: string;
    type: Assessment['type'];
    module: string;
    questionsCount: number;
    passPercent: number;
    xpReward: number;
    status: Assessment['status'];
    retryPolicy: Assessment['retryPolicy'];
    retryCooldownHours: number;
    timerMinutes: number;
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    showAnswersAfter: Assessment['showAnswersAfter'];
    xpTrigger: Assessment['xpTrigger'];
    certificate: boolean;
    availabilityWindow: Assessment['availabilityWindow'];
    scheduledStart: string;
    scheduledEnd: string;
  }>({
    title: '',
    type: 'MCQ',
    module: '',
    questionsCount: 10,
    passPercent: 70,
    xpReward: 50,
    status: 'Draft',
    retryPolicy: 'Max 3',
    retryCooldownHours: 24,
    timerMinutes: 15,
    shuffleQuestions: true,
    shuffleOptions: true,
    showAnswersAfter: 'After attempt',
    xpTrigger: 'On pass only',
    certificate: false,
    availabilityWindow: 'Always',
    scheduledStart: '',
    scheduledEnd: '',
  });

  // XP Rules state
  const [xpData, setXpData] = useState<XPRule[]>(xpRules);
  const [xpDialogOpen, setXpDialogOpen] = useState(false);
  const [editingXp, setEditingXp] = useState<XPRule | null>(null);
  const [xpForm, setXpForm] = useState({
    action: '',
    xpPoints: 0,
    rewardPoints: 0,
    frequency: '',
    active: true,
    bonusMultiplier: 1,
    bonusStart: '',
    bonusEnd: '',
  });
  const [doubleXpDialogOpen, setDoubleXpDialogOpen] = useState(false);
  const [doubleXpForm, setDoubleXpForm] = useState({ start: '', end: '' });

  // Reward Catalog state
  const [rewardData, setRewardData] = useState<RewardCatalogItem[]>(rewardCatalog);
  const [rewardDialogOpen, setRewardDialogOpen] = useState(false);
  const [editingReward, setEditingReward] = useState<RewardCatalogItem | null>(null);
  const [rewardForm, setRewardForm] = useState({
    name: '',
    description: '',
    pointCost: 0,
    stockLimit: 100,
    stockRemaining: 100,
    category: 'Voucher',
    active: true,
  });

  // Assessment functions
  const filteredAssess = assessData.filter(
    (a) =>
      a.title.toLowerCase().includes(searchAssess.toLowerCase()) ||
      a.module.toLowerCase().includes(searchAssess.toLowerCase())
  );

  const openAssessDialog = (a: Assessment | null) => {
    setEditingAssess(a);
    if (a) {
      setAssessForm({
        title: a.title,
        type: a.type,
        module: a.module,
        questionsCount: a.questionsCount,
        passPercent: a.passPercent,
        xpReward: a.xpReward,
        status: a.status,
        retryPolicy: a.retryPolicy,
        retryCooldownHours: a.retryCooldownHours,
        timerMinutes: a.timerMinutes,
        shuffleQuestions: a.shuffleQuestions,
        shuffleOptions: a.shuffleOptions,
        showAnswersAfter: a.showAnswersAfter,
        xpTrigger: a.xpTrigger,
        certificate: a.certificate,
        availabilityWindow: a.availabilityWindow,
        scheduledStart: a.scheduledStart,
        scheduledEnd: a.scheduledEnd,
      });
    } else {
      setAssessForm({
        title: '',
        type: 'MCQ',
        module: '',
        questionsCount: 10,
        passPercent: 70,
        xpReward: 50,
        status: 'Draft',
        retryPolicy: 'Max 3',
        retryCooldownHours: 24,
        timerMinutes: 15,
        shuffleQuestions: true,
        shuffleOptions: true,
        showAnswersAfter: 'After attempt',
        xpTrigger: 'On pass only',
        certificate: false,
        availabilityWindow: 'Always',
        scheduledStart: '',
        scheduledEnd: '',
      });
    }
    setAssessDialogOpen(true);
  };

  const saveAssess = () => {
    if (editingAssess) {
      setAssessData(assessData.map((a) => (a.id === editingAssess.id ? { ...a, ...assessForm } : a)));
      toast({ title: 'Assessment updated', description: `${assessForm.title} has been updated.` });
    } else {
      const newA: Assessment = { id: Date.now(), ...assessForm };
      setAssessData([...assessData, newA]);
      toast({ title: 'Assessment created', description: `${assessForm.title} has been created.` });
    }
    setAssessDialogOpen(false);
  };

  const deleteAssess = (id: number) => {
    setAssessData(assessData.filter((a) => a.id !== id));
    toast({ title: 'Assessment deleted' });
  };

  // XP Rules functions
  const filteredXp = xpData.filter((r) => r.action.toLowerCase().includes(searchXp.toLowerCase()));

  const openXpDialog = (r: XPRule | null) => {
    setEditingXp(r);
    if (r) {
      setXpForm({
        action: r.action,
        xpPoints: r.xpPoints,
        rewardPoints: r.rewardPoints,
        frequency: r.frequency,
        active: r.active,
        bonusMultiplier: r.bonusMultiplier,
        bonusStart: r.bonusStart,
        bonusEnd: r.bonusEnd,
      });
    } else {
      setXpForm({
        action: '',
        xpPoints: 0,
        rewardPoints: 0,
        frequency: '',
        active: true,
        bonusMultiplier: 1,
        bonusStart: '',
        bonusEnd: '',
      });
    }
    setXpDialogOpen(true);
  };

  const saveXp = () => {
    if (editingXp) {
      setXpData(xpData.map((r) => (r.id === editingXp.id ? { ...r, ...xpForm } : r)));
      toast({ title: 'XP Rule updated', description: `${xpForm.action} has been updated.` });
    } else {
      const newR: XPRule = { id: Date.now(), ...xpForm };
      setXpData([...xpData, newR]);
      toast({ title: 'XP Rule created', description: `${xpForm.action} has been created.` });
    }
    setXpDialogOpen(false);
  };

  const deleteXp = (id: number) => {
    setXpData(xpData.filter((r) => r.id !== id));
    toast({ title: 'XP Rule deleted' });
  };

  const toggleXPRule = (id: number) => {
    setXpData(xpData.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
    toast({ title: 'XP rule status updated' });
  };

  const createDoubleXp = () => {
    const newRule: XPRule = {
      id: Date.now(),
      action: `Double XP Event (${doubleXpForm.start} to ${doubleXpForm.end})`,
      xpPoints: 0,
      rewardPoints: 0,
      frequency: 'Event',
      active: true,
      bonusMultiplier: 2,
      bonusStart: doubleXpForm.start,
      bonusEnd: doubleXpForm.end,
    };
    setXpData([...xpData, newRule]);
    setDoubleXpDialogOpen(false);
    toast({ title: 'Double XP Event created!', description: `2x multiplier from ${doubleXpForm.start} to ${doubleXpForm.end}` });
  };

  // Reward functions
  const filteredRewards = rewardData.filter(
    (r) =>
      r.name.toLowerCase().includes(searchReward.toLowerCase()) ||
      r.category.toLowerCase().includes(searchReward.toLowerCase())
  );

  const openRewardDialog = (r: RewardCatalogItem | null) => {
    setEditingReward(r);
    if (r) {
      setRewardForm({
        name: r.name,
        description: r.description,
        pointCost: r.pointCost,
        stockLimit: r.stockLimit,
        stockRemaining: r.stockRemaining,
        category: r.category,
        active: r.active,
      });
    } else {
      setRewardForm({
        name: '',
        description: '',
        pointCost: 0,
        stockLimit: 100,
        stockRemaining: 100,
        category: 'Voucher',
        active: true,
      });
    }
    setRewardDialogOpen(true);
  };

  const saveReward = () => {
    if (editingReward) {
      setRewardData(rewardData.map((r) => (r.id === editingReward.id ? { ...r, ...rewardForm } : r)));
      toast({ title: 'Reward updated', description: `${rewardForm.name} has been updated.` });
    } else {
      const newR: RewardCatalogItem = { id: Date.now(), ...rewardForm };
      setRewardData([...rewardData, newR]);
      toast({ title: 'Reward created', description: `${rewardForm.name} has been created.` });
    }
    setRewardDialogOpen(false);
  };

  const toggleRewardActive = (id: number) => {
    setRewardData(rewardData.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
    toast({ title: 'Reward status updated' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Assessments & Rewards</h2>
        <p className="text-sm text-[#7A8599] mt-1">
          Manage assessments, XP reward rules, and the reward catalog.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger
            value="assessments"
            className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]"
          >
            <Award className="w-4 h-4 mr-1.5" /> Assessments
          </TabsTrigger>
          <TabsTrigger
            value="xp"
            className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px]"
          >
            <Zap className="w-4 h-4 mr-1.5" /> XP Rules
          </TabsTrigger>
          <TabsTrigger
            value="rewards"
            className="data-[state=active]:bg-[#6BA5C4] data-[state=active]:text-white rounded-[8px]"
          >
            <Gift className="w-4 h-4 mr-1.5" /> Reward Catalog
          </TabsTrigger>
        </TabsList>

        {/* ===================== ASSESSMENTS TAB ===================== */}
        <TabsContent value="assessments" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Assessments</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search assessments..."
                      value={searchAssess}
                      onChange={(e) => setSearchAssess(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button
                    onClick={() => openAssessDialog(null)}
                    className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Type</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Linked Module</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Questions</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Pass %</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">XP</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Retry</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Timer</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssess.map((a) => (
                      <tr
                        key={a.id}
                        className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors"
                      >
                        <td className="py-3 px-3">
                          <span className="font-medium text-[#1A2744]">{a.title}</span>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadgeClass[a.type]}`}
                          >
                            {a.type}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] max-w-[180px] truncate">{a.module}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{a.questionsCount}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{a.passPercent}%</td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold text-xs">
                            <Star className="w-3 h-3" />
                            {a.xpReward}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs">
                          {a.retryPolicy}
                          {a.retryCooldownHours > 0 && (
                            <span className="text-[10px] block text-[#7A8599]/70">
                              {a.retryCooldownHours}h cooldown
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-[#7A8599]">
                          {a.timerMinutes > 0 ? `${a.timerMinutes} min` : 'None'}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[a.status]}`}
                          >
                            {a.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 hover:bg-[#E1EFF6]"
                              onClick={() => openAssessDialog(a)}
                            >
                              <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 hover:bg-[#FDE8E8]"
                              onClick={() => deleteAssess(a.id)}
                            >
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredAssess.length === 0 && (
                      <tr>
                        <td colSpan={10} className="py-8 text-center text-[#7A8599]">
                          No assessments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ===================== XP RULES TAB ===================== */}
        <TabsContent value="xp" className="mt-4">
          {/* Double XP Quick Setup */}
          <Card className="bg-[#FFF6DC] border-[#C49A2A]/30 rounded-2xl shadow-sm mb-4">
            <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C49A2A]/20 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#C49A2A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A2744] text-sm">Double XP Event</p>
                  <p className="text-xs text-[#7A8599]">
                    Quickly set up a time-limited 2x multiplier for all XP actions.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setDoubleXpDialogOpen(true)}
                className="bg-[#C49A2A] hover:bg-[#A07E1F] text-white rounded-[10px] h-9 shrink-0"
              >
                <Zap className="w-4 h-4 mr-1.5" /> Create Double XP Event
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">XP & Reward Rules</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search XP rules..."
                      value={searchXp}
                      onChange={(e) => setSearchXp(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button
                    onClick={() => openXpDialog(null)}
                    className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Add Rule
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Action</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">XP Points</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Reward Pts</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Frequency</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Active</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Bonus</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredXp.map((rule) => (
                      <tr
                        key={rule.id}
                        className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors"
                      >
                        <td className="py-3 px-3 font-medium text-[#1A2744]">{rule.action}</td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold">
                            <Zap className="w-3.5 h-3.5" />
                            {rule.xpPoints}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-[#5E9A64] font-semibold">
                            <Star className="w-3.5 h-3.5" />
                            {rule.rewardPoints}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599]">{rule.frequency}</td>
                        <td className="py-3 px-3">
                          <Switch checked={rule.active} onCheckedChange={() => toggleXPRule(rule.id)} />
                        </td>
                        <td className="py-3 px-3">
                          {rule.bonusMultiplier > 1 ? (
                            <div>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF6DC] text-[#C49A2A]">
                                {rule.bonusMultiplier}x
                              </span>
                              {rule.bonusStart && rule.bonusEnd && (
                                <p className="text-[10px] text-[#7A8599] mt-0.5">
                                  {rule.bonusStart} → {rule.bonusEnd}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-[#7A8599]">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 hover:bg-[#E1EFF6]"
                              onClick={() => openXpDialog(rule)}
                            >
                              <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 hover:bg-[#FDE8E8]"
                              onClick={() => deleteXp(rule.id)}
                            >
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredXp.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-[#7A8599]">
                          No XP rules found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ===================== REWARD CATALOG TAB ===================== */}
        <TabsContent value="rewards" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Reward Catalog</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search rewards..."
                      value={searchReward}
                      onChange={(e) => setSearchReward(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button
                    onClick={() => openRewardDialog(null)}
                    className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Add Reward
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredRewards.map((reward) => {
                  const stockPercent =
                    reward.stockLimit > 0
                      ? Math.round((reward.stockRemaining / reward.stockLimit) * 100)
                      : 0;
                  const outOfStock = reward.stockRemaining === 0 && reward.stockLimit === 0;
                  return (
                    <Card
                      key={reward.id}
                      className={`bg-white border-[#E8E0D4] rounded-xl shadow-sm relative ${
                        !reward.active ? 'opacity-60' : ''
                      }`}
                    >
                      <CardContent className="p-4">
                        {/* Out of stock banner */}
                        {outOfStock && (
                          <div className="absolute top-2 right-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FDE8E8] text-[#D45B5B]">
                              <AlertTriangle className="w-3 h-3 mr-0.5" /> Out of Stock
                            </span>
                          </div>
                        )}

                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-[#F5EFE3] flex items-center justify-center shrink-0">
                            <Gift className="w-5 h-5 text-[#C49A2A]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-[#1A2744] text-sm">{reward.name}</p>
                            <p className="text-xs text-[#7A8599] mt-0.5 line-clamp-2">{reward.description}</p>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-[#7A8599]">Point Cost</span>
                            <span className="text-sm font-bold text-[#C49A2A]">
                              <Star className="w-3.5 h-3.5 inline mr-0.5" />
                              {reward.pointCost} pts
                            </span>
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-[#7A8599]">Stock</span>
                              <span className="text-xs font-medium text-[#1A2744]">
                                {reward.stockRemaining}/{reward.stockLimit}
                              </span>
                            </div>
                            <Progress
                              value={outOfStock ? 0 : stockPercent}
                              className="h-1.5 bg-[#E8E0D4]"
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${categoryBadgeClass[reward.category]}`}
                            >
                              {reward.category}
                            </span>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={reward.active}
                                onCheckedChange={() => toggleRewardActive(reward.id)}
                                className="scale-75"
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 hover:bg-[#E1EFF6]"
                                onClick={() => openRewardDialog(reward)}
                              >
                                <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredRewards.length === 0 && (
                  <div className="col-span-full py-12 text-center text-[#7A8599]">
                    <Gift className="w-10 h-10 mx-auto mb-2 text-[#E8E0D4]" />
                    <p>No rewards found.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ===================== ASSESSMENT DIALOG ===================== */}
      <Dialog open={assessDialogOpen} onOpenChange={setAssessDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {editingAssess ? 'Edit Assessment' : 'Add Assessment'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {/* Basic Info */}
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input
                value={assessForm.title}
                onChange={(e) => setAssessForm({ ...assessForm, title: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
                placeholder="Assessment title"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Type</Label>
                <Select
                  value={assessForm.type}
                  onValueChange={(v: Assessment['type']) => setAssessForm({ ...assessForm, type: v })}
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MCQ">MCQ</SelectItem>
                    <SelectItem value="True/False">True/False</SelectItem>
                    <SelectItem value="Scenario">Scenario</SelectItem>
                    <SelectItem value="Flashcard">Flashcard</SelectItem>
                    <SelectItem value="Quiz">Quiz</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Linked Module</Label>
                <Select
                  value={assessForm.module}
                  onValueChange={(v) => setAssessForm({ ...assessForm, module: v })}
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue placeholder="Select module" />
                  </SelectTrigger>
                  <SelectContent>
                    {learningModules.map((m) => (
                      <SelectItem key={m.id} value={m.title}>
                        {m.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Questions</Label>
                <Input
                  type="number"
                  value={assessForm.questionsCount}
                  onChange={(e) =>
                    setAssessForm({ ...assessForm, questionsCount: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">
                  Pass % ({assessForm.passPercent}%)
                </Label>
                <Slider
                  value={[assessForm.passPercent]}
                  onValueChange={([v]) => setAssessForm({ ...assessForm, passPercent: v })}
                  max={100}
                  step={5}
                  className="mt-2"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                <Input
                  type="number"
                  value={assessForm.xpReward}
                  onChange={(e) =>
                    setAssessForm({ ...assessForm, xpReward: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Trigger</Label>
                <Select
                  value={assessForm.xpTrigger}
                  onValueChange={(v: Assessment['xpTrigger']) =>
                    setAssessForm({ ...assessForm, xpTrigger: v })
                  }
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="On completion">On completion</SelectItem>
                    <SelectItem value="On pass only">On pass only</SelectItem>
                    <SelectItem value="Partial XP">Partial XP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Retry Policy</Label>
                <Select
                  value={assessForm.retryPolicy}
                  onValueChange={(v: Assessment['retryPolicy']) =>
                    setAssessForm({ ...assessForm, retryPolicy: v })
                  }
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Unlimited">Unlimited</SelectItem>
                    <SelectItem value="Max 3">Max 3</SelectItem>
                    <SelectItem value="Max 5">Max 5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Retry Cooldown (hours)</Label>
                <Input
                  type="number"
                  value={assessForm.retryCooldownHours}
                  onChange={(e) =>
                    setAssessForm({
                      ...assessForm,
                      retryCooldownHours: parseInt(e.target.value) || 0,
                    })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">
                  Timer (min, 0 = no timer)
                </Label>
                <Input
                  type="number"
                  value={assessForm.timerMinutes}
                  onChange={(e) =>
                    setAssessForm({ ...assessForm, timerMinutes: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between p-3 bg-white rounded-[10px] border border-[#E8E0D4]">
                <Label className="text-[#1A2744] text-sm font-medium">Shuffle Questions</Label>
                <Switch
                  checked={assessForm.shuffleQuestions}
                  onCheckedChange={(v) => setAssessForm({ ...assessForm, shuffleQuestions: v })}
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-[10px] border border-[#E8E0D4]">
                <Label className="text-[#1A2744] text-sm font-medium">Shuffle Options</Label>
                <Switch
                  checked={assessForm.shuffleOptions}
                  onCheckedChange={(v) => setAssessForm({ ...assessForm, shuffleOptions: v })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Show Answers After</Label>
                <Select
                  value={assessForm.showAnswersAfter}
                  onValueChange={(v: Assessment['showAnswersAfter']) =>
                    setAssessForm({ ...assessForm, showAnswersAfter: v })
                  }
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Never">Never</SelectItem>
                    <SelectItem value="After attempt">After attempt</SelectItem>
                    <SelectItem value="After pass">After pass</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-[10px] border border-[#E8E0D4]">
                <Label className="text-[#1A2744] text-sm font-medium">Certificate</Label>
                <Switch
                  checked={assessForm.certificate}
                  onCheckedChange={(v) => setAssessForm({ ...assessForm, certificate: v })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Availability Window</Label>
              <Select
                value={assessForm.availabilityWindow}
                onValueChange={(v: Assessment['availabilityWindow']) =>
                  setAssessForm({ ...assessForm, availabilityWindow: v })
                }
              >
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Always">Always</SelectItem>
                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {assessForm.availabilityWindow === 'Scheduled' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Scheduled Start</Label>
                  <Input
                    type="date"
                    value={assessForm.scheduledStart}
                    onChange={(e) => setAssessForm({ ...assessForm, scheduledStart: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Scheduled End</Label>
                  <Input
                    type="date"
                    value={assessForm.scheduledEnd}
                    onChange={(e) => setAssessForm({ ...assessForm, scheduledEnd: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
              <Select
                value={assessForm.status}
                onValueChange={(v: Assessment['status']) => setAssessForm({ ...assessForm, status: v })}
              >
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setAssessDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={saveAssess}
              className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== XP RULE DIALOG ===================== */}
      <Dialog open={xpDialogOpen} onOpenChange={setXpDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {editingXp ? 'Edit XP Rule' : 'Add XP Rule'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Action</Label>
              <Input
                value={xpForm.action}
                onChange={(e) => setXpForm({ ...xpForm, action: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
                placeholder="e.g. Complete a learning module"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Points</Label>
                <Input
                  type="number"
                  value={xpForm.xpPoints}
                  onChange={(e) => setXpForm({ ...xpForm, xpPoints: parseInt(e.target.value) || 0 })}
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Reward Points</Label>
                <Input
                  type="number"
                  value={xpForm.rewardPoints}
                  onChange={(e) =>
                    setXpForm({ ...xpForm, rewardPoints: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Frequency</Label>
                <Input
                  value={xpForm.frequency}
                  onChange={(e) => setXpForm({ ...xpForm, frequency: e.target.value })}
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                  placeholder="e.g. Per module"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Bonus Multiplier</Label>
                <Input
                  type="number"
                  step="0.5"
                  value={xpForm.bonusMultiplier}
                  onChange={(e) =>
                    setXpForm({ ...xpForm, bonusMultiplier: parseFloat(e.target.value) || 1 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>
            {xpForm.bonusMultiplier > 1 && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Bonus Start</Label>
                  <Input
                    type="date"
                    value={xpForm.bonusStart}
                    onChange={(e) => setXpForm({ ...xpForm, bonusStart: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Bonus End</Label>
                  <Input
                    type="date"
                    value={xpForm.bonusEnd}
                    onChange={(e) => setXpForm({ ...xpForm, bonusEnd: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                </div>
              </div>
            )}
            <div className="flex items-center justify-between p-3 bg-white rounded-[10px] border border-[#E8E0D4]">
              <Label className="text-[#1A2744] text-sm font-medium">Active</Label>
              <Switch
                checked={xpForm.active}
                onCheckedChange={(v) => setXpForm({ ...xpForm, active: v })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setXpDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={saveXp}
              className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== DOUBLE XP EVENT DIALOG ===================== */}
      <Dialog open={doubleXpDialogOpen} onOpenChange={setDoubleXpDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C49A2A]" /> Double XP Event
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-[#7A8599]">
            Set up a time-limited 2x multiplier event. All active XP rules will earn double points
            during this period.
          </p>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Event Start</Label>
              <Input
                type="date"
                value={doubleXpForm.start}
                onChange={(e) => setDoubleXpForm({ ...doubleXpForm, start: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Event End</Label>
              <Input
                type="date"
                value={doubleXpForm.end}
                onChange={(e) => setDoubleXpForm({ ...doubleXpForm, end: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDoubleXpDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={createDoubleXp}
              className="bg-[#C49A2A] hover:bg-[#A07E1F] text-white rounded-[10px]"
            >
              <Zap className="w-4 h-4 mr-1" /> Create Event
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== REWARD DIALOG ===================== */}
      <Dialog open={rewardDialogOpen} onOpenChange={setRewardDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {editingReward ? 'Edit Reward' : 'Add Reward'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Name</Label>
              <Input
                value={rewardForm.name}
                onChange={(e) => setRewardForm({ ...rewardForm, name: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
                placeholder="Reward name"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
              <Input
                value={rewardForm.description}
                onChange={(e) => setRewardForm({ ...rewardForm, description: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
                placeholder="Reward description"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Point Cost</Label>
                <Input
                  type="number"
                  value={rewardForm.pointCost}
                  onChange={(e) =>
                    setRewardForm({ ...rewardForm, pointCost: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select
                  value={rewardForm.category}
                  onValueChange={(v) => setRewardForm({ ...rewardForm, category: v })}
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Voucher">Voucher</SelectItem>
                    <SelectItem value="Merchandise">Merchandise</SelectItem>
                    <SelectItem value="Digital">Digital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Stock Limit</Label>
                <Input
                  type="number"
                  value={rewardForm.stockLimit}
                  onChange={(e) =>
                    setRewardForm({ ...rewardForm, stockLimit: parseInt(e.target.value) || 0 })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Stock Remaining</Label>
                <Input
                  type="number"
                  value={rewardForm.stockRemaining}
                  onChange={(e) =>
                    setRewardForm({
                      ...rewardForm,
                      stockRemaining: parseInt(e.target.value) || 0,
                    })
                  }
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-[10px] border border-[#E8E0D4]">
              <Label className="text-[#1A2744] text-sm font-medium">Active</Label>
              <Switch
                checked={rewardForm.active}
                onCheckedChange={(v) => setRewardForm({ ...rewardForm, active: v })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRewardDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={saveReward}
              className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
