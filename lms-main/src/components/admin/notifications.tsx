'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Bell,
  Plus,
  Pencil,
  Trash2,
  Send,
  Mail,
  Smartphone,
  Monitor,
  Code2,
  Info,
  Users,
  CheckCircle2,
  Clock,
  History,
  AlertTriangle,
  XCircle,
  Search,
  MapPin,
  Navigation,
  Eye,
  TrendingUp,
  Link2,
  Layers,
  Copy,
} from 'lucide-react';
import {
  notificationTemplates,
  type NotificationTemplate,
  broadcastNotifications,
  type BroadcastNotification,
  notificationHistory,
  type NotificationHistoryItem,
  notificationDestinationOptions,
  regionOptions,
  tierOptions,
  roleOptions,
} from './data';

const triggerEvents = [
  'Module published',
  'Module scheduled to publish',
  'UGC approved',
  'UGC rejected',
  'UGC submitted',
  'XP threshold reached',
  'Level achieved',
  'Urgent video pinned',
  'Quiz deadline approaching',
  'Assessment passed',
  'Assessment failed',
  'Daily login streak',
  'New badge earned',
  'Leaderboard update',
];

export default function Notifications() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('templates');

  // Templates state
  const [templates, setTemplates] = useState<NotificationTemplate[]>(notificationTemplates);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<NotificationTemplate | null>(null);
  const [templateForm, setTemplateForm] = useState({
    name: '',
    triggerEvent: '',
    channel: 'Both' as 'Push' | 'In-app' | 'Both',
    messageTemplate: '',
    active: true,
    advanceNoticeDays: 0,
    frequencyCap: '',
  });

  // Broadcast state
  const [broadcasts, setBroadcasts] = useState<BroadcastNotification[]>(broadcastNotifications);
  const [broadcastDialogOpen, setBroadcastDialogOpen] = useState(false);
  const [editingBroadcast, setEditingBroadcast] = useState<BroadcastNotification | null>(null);
  const [broadcastForm, setBroadcastForm] = useState({
    title: '',
    message: '',
    targetRegions: [] as string[],
    targetTiers: [] as string[],
    targetRoles: [] as string[],
    scheduledAt: '',
    sendNow: false,
    status: 'Draft' as 'Draft' | 'Scheduled' | 'Sent',
    deliveryType: ['In-App', 'Push'] as ('In-App' | 'Push')[],
    destination: '',
    customDestination: '',
  });

  // History state
  const [historyData] = useState<NotificationHistoryItem[]>(notificationHistory);
  const [historySearch, setHistorySearch] = useState('');
  const [historyTypeFilter, setHistoryTypeFilter] = useState('All');
  const [historyStatusFilter, setHistoryStatusFilter] = useState('All');

  // Template handlers
  const openNewTemplate = () => {
    setEditingTemplate(null);
    setTemplateForm({
      name: '',
      triggerEvent: '',
      channel: 'Both',
      messageTemplate: '',
      active: true,
      advanceNoticeDays: 0,
      frequencyCap: '',
    });
    setTemplateDialogOpen(true);
  };

  const openEditTemplate = (t: NotificationTemplate) => {
    setEditingTemplate(t);
    setTemplateForm({
      name: t.name,
      triggerEvent: t.triggerEvent,
      channel: t.channel,
      messageTemplate: t.messageTemplate,
      active: t.active,
      advanceNoticeDays: t.advanceNoticeDays,
      frequencyCap: t.frequencyCap,
    });
    setTemplateDialogOpen(true);
  };

  const saveTemplate = () => {
    if (!templateForm.name || !templateForm.triggerEvent) {
      toast({ title: 'Validation Error', description: 'Name and trigger event are required.' });
      return;
    }
    if (editingTemplate) {
      setTemplates(templates.map(t =>
        t.id === editingTemplate.id ? { ...t, ...templateForm } : t
      ));
      toast({ title: 'Template Updated', description: `"${templateForm.name}" has been updated.` });
    } else {
      const newTemplate: NotificationTemplate = {
        id: Math.max(...templates.map(t => t.id), 0) + 1,
        ...templateForm,
      };
      setTemplates([...templates, newTemplate]);
      toast({ title: 'Template Created', description: `"${templateForm.name}" has been created.` });
    }
    setTemplateDialogOpen(false);
  };

  const deleteTemplate = (id: number) => {
    const t = templates.find(t => t.id === id);
    setTemplates(templates.filter(t => t.id !== id));
    toast({ title: 'Template Deleted', description: `"${t?.name}" has been removed.` });
  };

  const toggleTemplateActive = (id: number) => {
    setTemplates(templates.map(t => t.id === id ? { ...t, active: !t.active } : t));
  };

  // Broadcast handlers
  const openNewBroadcast = () => {
    setEditingBroadcast(null);
    setIsDuplicate(false);
    setBroadcastForm({
      title: '',
      message: '',
      targetRegions: [],
      targetTiers: [],
      targetRoles: [],
      scheduledAt: '',
      sendNow: false,
      status: 'Draft',
      deliveryType: ['In-App', 'Push'],
      destination: '',
      customDestination: '',
    });
    setBroadcastDialogOpen(true);
  };

  const openEditBroadcast = (b: BroadcastNotification) => {
    setEditingBroadcast(b);
    setIsDuplicate(false);
    const isCustomDest = b.destination && !notificationDestinationOptions.filter(d => d !== 'Custom').includes(b.destination);
    setBroadcastForm({
      title: b.title,
      message: b.message,
      targetRegions: b.targetSegment.regions,
      targetTiers: b.targetSegment.tiers,
      targetRoles: b.targetSegment.roles,
      scheduledAt: b.scheduledAt,
      sendNow: false,
      status: b.status,
      deliveryType: [...b.deliveryType],
      destination: isCustomDest ? 'Custom' : b.destination,
      customDestination: isCustomDest ? b.destination : '',
    });
    setBroadcastDialogOpen(true);
  };

  const toggleDeliveryType = (type: 'In-App' | 'Push') => {
    setBroadcastForm(prev => ({
      ...prev,
      deliveryType: prev.deliveryType.includes(type)
        ? prev.deliveryType.filter(t => t !== type)
        : [...prev.deliveryType, type],
    }));
  };

  const getEffectiveDestination = () => {
    if (broadcastForm.destination === 'Custom') {
      return broadcastForm.customDestination.trim();
    }
    return broadcastForm.destination;
  };

  const saveBroadcast = () => {
    if (!broadcastForm.title || !broadcastForm.message) {
      toast({ title: 'Validation Error', description: 'Title and message are required.' });
      return;
    }
    if (broadcastForm.deliveryType.length === 0) {
      toast({ title: 'Validation Error', description: 'Select at least one delivery type (In-App or Push).' });
      return;
    }
    const effectiveDestination = getEffectiveDestination();
    if (broadcastForm.destination === 'Custom' && !effectiveDestination) {
      toast({ title: 'Validation Error', description: 'Please enter a custom destination.' });
      return;
    }
    const segment = {
      regions: broadcastForm.targetRegions.length > 0 ? broadcastForm.targetRegions : ['All India'],
      tiers: broadcastForm.targetTiers.length > 0 ? broadcastForm.targetTiers : ['All'],
      roles: broadcastForm.targetRoles.length > 0 ? broadcastForm.targetRoles : roleOptions,
      languages: ['Hindi', 'English'],
      experienceLevel: ['New (0-3 months)', 'Mid (3-12 months)', 'Veteran (1+ year)'],
    };

    if (editingBroadcast) {
      setBroadcasts(broadcasts.map(b =>
        b.id === editingBroadcast.id
          ? {
              ...b,
              title: broadcastForm.title,
              message: broadcastForm.message,
              targetSegment: segment,
              scheduledAt: broadcastForm.sendNow ? '' : broadcastForm.scheduledAt,
              status: broadcastForm.sendNow ? 'Sent' as const : broadcastForm.status,
              sentAt: broadcastForm.sendNow ? new Date().toISOString().slice(0, 16) : b.sentAt,
              recipientCount: broadcastForm.sendNow ? 2847 : b.recipientCount,
              deliveryRate: broadcastForm.sendNow ? 0 : b.deliveryRate,
              deliveryType: [...broadcastForm.deliveryType],
              destination: effectiveDestination,
            }
          : b
      ));
      toast({ title: 'Broadcast Updated', description: `"${broadcastForm.title}" has been updated.` });
    } else {
      const newBroadcast: BroadcastNotification = {
        id: Math.max(...broadcasts.map(b => b.id), 0) + 1,
        title: broadcastForm.title,
        message: broadcastForm.message,
        targetSegment: segment,
        scheduledAt: broadcastForm.sendNow ? '' : broadcastForm.scheduledAt,
        status: broadcastForm.sendNow ? 'Sent' : broadcastForm.status,
        sentAt: broadcastForm.sendNow ? new Date().toISOString().slice(0, 16) : '',
        recipientCount: broadcastForm.sendNow ? 2847 : 0,
        deliveryRate: broadcastForm.sendNow ? 0 : 0,
        deliveryType: [...broadcastForm.deliveryType],
        destination: effectiveDestination,
      };
      setBroadcasts([...broadcasts, newBroadcast]);
      toast({ title: 'Broadcast Created', description: `"${broadcastForm.title}" has been created.` });
    }
    setBroadcastDialogOpen(false);
  };

  const deleteBroadcast = (id: number) => {
    const b = broadcasts.find(b => b.id === id);
    setBroadcasts(broadcasts.filter(b => b.id !== id));
    toast({ title: 'Broadcast Deleted', description: `"${b?.title}" has been removed.` });
  };

  const [isDuplicate, setIsDuplicate] = useState(false);

  const duplicateBroadcast = (b: BroadcastNotification) => {
    const isCustomDest = b.destination && !notificationDestinationOptions.filter(d => d !== 'Custom').includes(b.destination);
    setEditingBroadcast(null);
    setIsDuplicate(true);
    setBroadcastForm({
      title: `${b.title} (Copy)`,
      message: b.message,
      targetRegions: [...b.targetSegment.regions],
      targetTiers: [...b.targetSegment.tiers],
      targetRoles: [...b.targetSegment.roles],
      scheduledAt: '',
      sendNow: false,
      status: 'Draft',
      deliveryType: [...b.deliveryType],
      destination: isCustomDest ? 'Custom' : b.destination,
      customDestination: isCustomDest ? b.destination : '',
    });
    setActiveTab('broadcast');
    setBroadcastDialogOpen(true);
  };

  const duplicateHistory = (h: NotificationHistoryItem) => {
    const isCustomDest = h.destination && !notificationDestinationOptions.filter(d => d !== 'Custom').includes(h.destination);
    const channelToDeliveryType = (channel: string): ('In-App' | 'Push')[] => {
      if (channel === 'Both') return ['In-App', 'Push'];
      if (channel === 'In-App') return ['In-App'];
      if (channel === 'Push') return ['Push'];
      return ['In-App', 'Push'];
    };
    setEditingBroadcast(null);
    setIsDuplicate(true);
    setBroadcastForm({
      title: `${h.title} (Copy)`,
      message: h.message,
      targetRegions: [...h.targetSegment.regions],
      targetTiers: [...h.targetSegment.tiers],
      targetRoles: [...h.targetSegment.roles],
      scheduledAt: '',
      sendNow: false,
      status: 'Draft',
      deliveryType: channelToDeliveryType(h.channel),
      destination: isCustomDest ? 'Custom' : h.destination,
      customDestination: isCustomDest ? h.destination : '',
    });
    setActiveTab('broadcast');
    setBroadcastDialogOpen(true);
  };

  const getSegmentSummary = (segment: BroadcastNotification['targetSegment']) => {
    const parts: string[] = [];
    if (segment.regions.length > 0) parts.push(segment.regions.join(', '));
    if (segment.tiers.length > 0 && segment.tiers[0] !== 'All') parts.push(segment.tiers.join(', '));
    if (segment.roles.length > 0 && segment.roles.length < 4) parts.push(segment.roles.join(', '));
    return parts.length > 0 ? parts.join(' · ') : 'All Champions';
  };

  const getChannelBadge = (channel: string) => {
    if (channel === 'Push') return <Badge className="bg-[#E1EFF6] text-[#6BA5C4] text-[10px] rounded-full"><Smartphone className="w-3 h-3 mr-1" />Push</Badge>;
    if (channel === 'In-app') return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full"><Monitor className="w-3 h-3 mr-1" />In-app</Badge>;
    return <Badge className="bg-[#F5EFE3] text-[#C49A2A] text-[10px] rounded-full"><Smartphone className="w-3 h-3 mr-0.5" /><Monitor className="w-3 h-3 mr-1" />Both</Badge>;
  };

  const getDeliveryTypeBadges = (deliveryType: ('In-App' | 'Push')[]) => {
    if (deliveryType.length === 2) {
      return <Badge className="bg-[#F5EFE3] text-[#C49A2A] text-[10px] rounded-full"><Monitor className="w-3 h-3 mr-0.5" /><Smartphone className="w-3 h-3 mr-1" />Both</Badge>;
    }
    if (deliveryType.includes('In-App')) {
      return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full"><Monitor className="w-3 h-3 mr-1" />In-App</Badge>;
    }
    if (deliveryType.includes('Push')) {
      return <Badge className="bg-[#E1EFF6] text-[#6BA5C4] text-[10px] rounded-full"><Smartphone className="w-3 h-3 mr-1" />Push</Badge>;
    }
    return <Badge className="bg-[#E8E0D4] text-[#7A8599] text-[10px] rounded-full">None</Badge>;
  };

  const getBroadcastStatusBadge = (status: string) => {
    switch (status) {
      case 'Draft': return <Badge className="bg-[#F5EFE3] text-[#7A8599] text-[10px] rounded-full">{status}</Badge>;
      case 'Scheduled': return <Badge className="bg-[#E1EFF6] text-[#6BA5C4] text-[10px] rounded-full"><Clock className="w-3 h-3 mr-1" />{status}</Badge>;
      case 'Sent': return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full"><CheckCircle2 className="w-3 h-3 mr-1" />{status}</Badge>;
      default: return <Badge className="bg-[#F5EFE3] text-[#7A8599] text-[10px] rounded-full">{status}</Badge>;
    }
  };

  const getHistoryStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered': return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full"><CheckCircle2 className="w-3 h-3 mr-1" />Delivered</Badge>;
      case 'Partial': return <Badge className="bg-[#FFF6DC] text-[#C49A2A] text-[10px] rounded-full"><AlertTriangle className="w-3 h-3 mr-1" />Partial</Badge>;
      case 'Failed': return <Badge className="bg-[#FDE8E8] text-[#D45B5B] text-[10px] rounded-full"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>;
      default: return <Badge className="bg-[#F5EFE3] text-[#7A8599] text-[10px] rounded-full">{status}</Badge>;
    }
  };

  const getHistoryChannelBadge = (channel: string) => {
    if (channel === 'Push') return <Badge className="bg-[#E1EFF6] text-[#6BA5C4] text-[10px] rounded-full"><Smartphone className="w-3 h-3 mr-1" />Push</Badge>;
    if (channel === 'In-App') return <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full"><Monitor className="w-3 h-3 mr-1" />In-App</Badge>;
    return <Badge className="bg-[#F5EFE3] text-[#C49A2A] text-[10px] rounded-full"><Smartphone className="w-3 h-3 mr-0.5" /><Monitor className="w-3 h-3 mr-1" />Both</Badge>;
  };

  // History filtering
  const filteredHistory = historyData.filter((h) => {
    const matchSearch = h.title.toLowerCase().includes(historySearch.toLowerCase()) || h.message.toLowerCase().includes(historySearch.toLowerCase());
    const matchType = historyTypeFilter === 'All' || h.type === historyTypeFilter;
    const matchStatus = historyStatusFilter === 'All' || h.status === historyStatusFilter;
    return matchSearch && matchType && matchStatus;
  });

  // History stats
  const historyStats = {
    total: historyData.length,
    delivered: historyData.filter(h => h.status === 'Delivered').length,
    partial: historyData.filter(h => h.status === 'Partial').length,
    failed: historyData.filter(h => h.status === 'Failed').length,
    avgDeliveryRate: historyData.length > 0 ? Math.round(historyData.reduce((acc, h) => acc + h.deliveryRate, 0) / historyData.length * 10) / 10 : 0,
    avgOpenRate: historyData.length > 0 ? Math.round(historyData.reduce((acc, h) => acc + h.openRate, 0) / historyData.length * 10) / 10 : 0,
    totalRecipients: historyData.reduce((acc, h) => acc + h.recipientCount, 0),
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Notifications</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage notification templates, broadcast messages, and view delivery history.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger value="templates" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
            <Mail className="w-4 h-4 mr-1.5" /> Templates
          </TabsTrigger>
          <TabsTrigger value="broadcast" className="data-[state=active]:bg-[#6BA5C4] data-[state=active]:text-white rounded-[8px]">
            <Send className="w-4 h-4 mr-1.5" /> Broadcast
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-[#8B5FBF] data-[state=active]:text-white rounded-[8px]">
            <History className="w-4 h-4 mr-1.5" /> History
          </TabsTrigger>
        </TabsList>

        {/* ==================== TEMPLATES TAB ==================== */}
        <TabsContent value="templates" className="mt-4 space-y-4">
          {/* Variable Reference Card */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#8B5FBF]" />
                <CardTitle className="text-base font-semibold text-[#1A2744]">Template Variables Reference</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { var: '{{champion_name}}', desc: 'Champion\'s display name' },
                  { var: '{{module_title}}', desc: 'Learning module title' },
                  { var: '{{xp_earned}}', desc: 'XP points earned' },
                  { var: '{{badge_name}}', desc: 'Badge or level name' },
                  { var: '{{rejection_reason}}', desc: 'UGC rejection reason' },
                  { var: '{{days_remaining}}', desc: 'Days until deadline' },
                  { var: '{{scheduled_date}}', desc: 'Scheduled publish date' },
                  { var: '{{region_name}}', desc: 'Champion\'s region' },
                ].map((v) => (
                  <div key={v.var} className="bg-[#F5EFE3] rounded-[10px] p-3">
                    <code className="text-xs font-mono text-[#8B5FBF] font-semibold">{v.var}</code>
                    <p className="text-[10px] text-[#7A8599] mt-1">{v.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Templates Table */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#5E9A64]" />
                  <CardTitle className="text-base font-semibold text-[#1A2744]">Notification Templates</CardTitle>
                </div>
                <Button onClick={openNewTemplate} className="bg-[#5E9A64] hover:bg-[#4E8A54] text-white rounded-[10px] h-9">
                  <Plus className="w-4 h-4 mr-1.5" /> Add Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Name</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Trigger Event</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Channel</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Message Template</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Active</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Notice Days</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Frequency Cap</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {templates.map((t) => (
                      <tr key={t.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3 font-medium text-[#1A2744] text-xs">{t.name}</td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs">{t.triggerEvent}</td>
                        <td className="py-3 px-3">{getChannelBadge(t.channel)}</td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs max-w-[200px] truncate" title={t.messageTemplate}>
                          {t.messageTemplate}
                        </td>
                        <td className="py-3 px-3">
                          <Switch checked={t.active} onCheckedChange={() => toggleTemplateActive(t.id)} />
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs">
                          {t.advanceNoticeDays > 0 ? `${t.advanceNoticeDays} day${t.advanceNoticeDays > 1 ? 's' : ''}` : '—'}
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs">{t.frequencyCap}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" onClick={() => openEditTemplate(t)} className="h-7 w-7 p-0 hover:bg-[#F5EFE3]">
                              <Pencil className="w-3.5 h-3.5 text-[#7A8599]" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => deleteTemplate(t.id)} className="h-7 w-7 p-0 hover:bg-[#FDE8E8]">
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {templates.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599] text-sm">No notification templates found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== BROADCAST TAB ==================== */}
        <TabsContent value="broadcast" className="mt-4 space-y-4">
          {/* Broadcast Table */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#6BA5C4]" />
                  <CardTitle className="text-base font-semibold text-[#1A2744]">Broadcast Notifications</CardTitle>
                </div>
                <Button onClick={openNewBroadcast} className="bg-[#6BA5C4] hover:bg-[#5B95B4] text-white rounded-[10px] h-9">
                  <Plus className="w-4 h-4 mr-1.5" /> Send Broadcast
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Message</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target Segment</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Delivery Type</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Destination</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Scheduled At</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Sent At</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Recipients</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Delivery Rate</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {broadcasts.map((b) => (
                      <tr key={b.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3 font-medium text-[#1A2744] text-xs">{b.title}</td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs max-w-[160px] truncate" title={b.message}>
                          {b.message}
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs max-w-[120px] truncate" title={getSegmentSummary(b.targetSegment)}>
                          {getSegmentSummary(b.targetSegment)}
                        </td>
                        <td className="py-3 px-3">{getDeliveryTypeBadges(b.deliveryType)}</td>
                        <td className="py-3 px-3">
                          {b.destination ? (
                            <div className="flex items-center gap-1 text-xs">
                              <Navigation className="w-3 h-3 text-[#8B5FBF] shrink-0" />
                              <span className="text-[#1A2744] font-medium max-w-[130px] truncate" title={b.destination}>{b.destination}</span>
                            </div>
                          ) : (
                            <span className="text-[#7A8599] text-xs">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs whitespace-nowrap">
                          {b.scheduledAt || '—'}
                        </td>
                        <td className="py-3 px-3">{getBroadcastStatusBadge(b.status)}</td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs whitespace-nowrap">
                          {b.sentAt || '—'}
                        </td>
                        <td className="py-3 px-3 text-[#1A2744] text-xs font-medium">
                          {b.recipientCount > 0 ? b.recipientCount.toLocaleString() : '—'}
                        </td>
                        <td className="py-3 px-3">
                          {b.deliveryRate > 0 ? (
                            <div className="flex items-center gap-1.5">
                              <div className="w-12 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                                <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${b.deliveryRate}%` }} />
                              </div>
                              <span className="text-[10px] font-semibold text-[#5E9A64]">{b.deliveryRate}%</span>
                            </div>
                          ) : (
                            <span className="text-[#7A8599] text-xs">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" onClick={() => duplicateBroadcast(b)} className="h-7 w-7 p-0 hover:bg-[#E1EFF6]" title="Duplicate & edit before sending">
                              <Copy className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => openEditBroadcast(b)} className="h-7 w-7 p-0 hover:bg-[#F5EFE3]" disabled={b.status === 'Sent'}>
                              <Pencil className="w-3.5 h-3.5 text-[#7A8599]" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => deleteBroadcast(b.id)} className="h-7 w-7 p-0 hover:bg-[#FDE8E8]" disabled={b.status === 'Sent'}>
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {broadcasts.length === 0 && (
                      <tr><td colSpan={11} className="py-8 text-center text-[#7A8599] text-sm">No broadcasts found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Stats for Sent Broadcasts */}
          {broadcasts.some(b => b.status === 'Sent') && (
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#5E9A64]" />
                  <CardTitle className="text-base font-semibold text-[#1A2744]">Delivery Stats</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {broadcasts.filter(b => b.status === 'Sent').map((b) => (
                    <div key={b.id} className="bg-[#F5EFE3] rounded-[10px] p-4">
                      <h4 className="text-sm font-semibold text-[#1A2744] mb-3">{b.title}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Sent At</span>
                          <span className="text-xs font-medium text-[#1A2744]">{b.sentAt}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Delivery Type</span>
                          <span className="text-xs">{getDeliveryTypeBadges(b.deliveryType)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Destination</span>
                          <span className="text-xs font-medium text-[#8B5FBF] flex items-center gap-0.5">
                            <Navigation className="w-3 h-3" />
                            {b.destination || '—'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Recipients</span>
                          <span className="text-xs font-medium text-[#1A2744]">{b.recipientCount.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Delivery Rate</span>
                          <span className="text-xs font-semibold text-[#5E9A64]">{b.deliveryRate}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                          <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${b.deliveryRate}%` }} />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Delivered</span>
                          <span className="text-xs font-medium text-[#1A2744]">
                            {Math.round(b.recipientCount * b.deliveryRate / 100).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#7A8599]">Failed</span>
                          <span className="text-xs font-medium text-[#D45B5B]">
                            {(b.recipientCount - Math.round(b.recipientCount * b.deliveryRate / 100)).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* ==================== HISTORY TAB ==================== */}
        <TabsContent value="history" className="mt-4 space-y-4">
          {/* History Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: 'Total Sent', value: historyStats.total, color: '#1A2744', icon: History },
              { label: 'Delivered', value: historyStats.delivered, color: '#5E9A64', icon: CheckCircle2 },
              { label: 'Partial', value: historyStats.partial, color: '#C49A2A', icon: AlertTriangle },
              { label: 'Failed', value: historyStats.failed, color: '#D45B5B', icon: XCircle },
              { label: 'Avg Delivery', value: `${historyStats.avgDeliveryRate}%`, color: '#6BA5C4', icon: TrendingUp },
              { label: 'Avg Open Rate', value: `${historyStats.avgOpenRate}%`, color: '#8B5FBF', icon: Eye },
              { label: 'Total Recipients', value: historyStats.totalRecipients.toLocaleString(), color: '#1A2744', icon: Users },
            ].map((stat) => (
              <Card key={stat.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
                <CardContent className="p-3 text-center">
                  <stat.icon className="w-4 h-4 mx-auto mb-1" style={{ color: stat.color }} />
                  <p className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-[9px] text-[#7A8599]">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* History Filters */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="relative flex-1 w-full sm:max-w-xs">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                  <Input
                    placeholder="Search history..."
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    className="pl-8 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm w-full"
                  />
                </div>
                <Select value={historyTypeFilter} onValueChange={setHistoryTypeFilter}>
                  <SelectTrigger className="w-full sm:w-36 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Types</SelectItem>
                    <SelectItem value="Template">Template</SelectItem>
                    <SelectItem value="Broadcast">Broadcast</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={historyStatusFilter} onValueChange={setHistoryStatusFilter}>
                  <SelectTrigger className="w-full sm:w-36 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Status</SelectItem>
                    <SelectItem value="Delivered">Delivered</SelectItem>
                    <SelectItem value="Partial">Partial</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* History Table */}
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#8B5FBF]" />
                <CardTitle className="text-base font-semibold text-[#1A2744]">Notification History</CardTitle>
              </div>
              <p className="text-xs text-[#7A8599]">Complete log of all notifications sent — both template-triggered and broadcast messages.</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Type</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Channel</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Destination</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Sent At</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Recipients</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Delivery Rate</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Open Rate</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((h) => (
                      <tr key={h.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-[#1A2744] text-xs">{h.title}</p>
                            <p className="text-[10px] text-[#7A8599] max-w-[200px] truncate" title={h.message}>{h.message}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={`text-[10px] rounded-full ${h.type === 'Broadcast' ? 'bg-[#E1EFF6] text-[#6BA5C4]' : 'bg-[#F0E6F8] text-[#8B5FBF]'}`}>
                            {h.type === 'Broadcast' ? <Send className="w-3 h-3 mr-1" /> : <Mail className="w-3 h-3 mr-1" />}
                            {h.type}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">{getHistoryChannelBadge(h.channel)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 text-xs">
                            <Navigation className="w-3 h-3 text-[#8B5FBF] shrink-0" />
                            <span className="text-[#1A2744] font-medium max-w-[130px] truncate" title={h.destination}>{h.destination}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-col">
                            <span className="text-[#7A8599] text-xs">{h.sentAt}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1A2744] text-xs font-medium">
                          {h.recipientCount.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <div className="w-14 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                              <div className={`h-full rounded-full ${h.deliveryRate >= 90 ? 'bg-[#5E9A64]' : h.deliveryRate >= 70 ? 'bg-[#C49A2A]' : 'bg-[#D45B5B]'}`} style={{ width: `${h.deliveryRate}%` }} />
                            </div>
                            <span className={`text-[10px] font-semibold ${h.deliveryRate >= 90 ? 'text-[#5E9A64]' : h.deliveryRate >= 70 ? 'text-[#C49A2A]' : 'text-[#D45B5B]'}`}>{h.deliveryRate}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <div className="w-14 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                              <div className="h-full rounded-full bg-[#8B5FBF]" style={{ width: `${h.openRate}%` }} />
                            </div>
                            <span className="text-[10px] font-semibold text-[#8B5FBF]">{h.openRate}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{getHistoryStatusBadge(h.status)}</td>
                        <td className="py-3 px-4">
                          <Button variant="ghost" size="sm" onClick={() => duplicateHistory(h)} className="h-7 px-2 hover:bg-[#E1EFF6] text-[#6BA5C4] text-[10px] gap-1" title="Duplicate & edit before sending">
                            <Copy className="w-3.5 h-3.5" />
                            Duplicate
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {filteredHistory.length === 0 && (
                      <tr><td colSpan={10} className="py-8 text-center text-[#7A8599] text-sm">No notification history found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ==================== ADD/EDIT TEMPLATE DIALOG ==================== */}
      <Dialog open={templateDialogOpen} onOpenChange={setTemplateDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {editingTemplate ? 'Edit Template' : 'Add Template'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label className="text-xs text-[#7A8599]">Name</Label>
              <Input
                value={templateForm.name}
                onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                placeholder="Template name"
                className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9"
              />
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Trigger Event</Label>
              <Select
                value={templateForm.triggerEvent}
                onValueChange={(v) => setTemplateForm({ ...templateForm, triggerEvent: v })}
              >
                <SelectTrigger className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9">
                  <SelectValue placeholder="Select trigger event" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                  {triggerEvents.map((e) => (
                    <SelectItem key={e} value={e} className="text-xs">{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Channel</Label>
              <Select
                value={templateForm.channel}
                onValueChange={(v) => setTemplateForm({ ...templateForm, channel: v as 'Push' | 'In-app' | 'Both' })}
              >
                <SelectTrigger className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                  <SelectItem value="Push" className="text-xs">Push</SelectItem>
                  <SelectItem value="In-app" className="text-xs">In-app</SelectItem>
                  <SelectItem value="Both" className="text-xs">Both</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Message Template</Label>
              <Textarea
                value={templateForm.messageTemplate}
                onChange={(e) => setTemplateForm({ ...templateForm, messageTemplate: e.target.value })}
                placeholder="Write your message template..."
                className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] min-h-[100px] text-sm"
                rows={4}
              />
              <div className="flex items-start gap-1.5 mt-1.5">
                <Info className="w-3.5 h-3.5 text-[#6BA5C4] shrink-0 mt-0.5" />
                <p className="text-[10px] text-[#7A8599]">
                  Use variables: <code className="text-[#8B5FBF]">{'{{champion_name}}'}</code>, <code className="text-[#8B5FBF]">{'{{module_title}}'}</code>, <code className="text-[#8B5FBF]">{'{{xp_earned}}'}</code>, <code className="text-[#8B5FBF]">{'{{badge_name}}'}</code>
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-[#7A8599]">Advance Notice Days</Label>
                <Input
                  type="number"
                  min={0}
                  value={templateForm.advanceNoticeDays}
                  onChange={(e) => setTemplateForm({ ...templateForm, advanceNoticeDays: parseInt(e.target.value) || 0 })}
                  className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9"
                />
              </div>
              <div>
                <Label className="text-xs text-[#7A8599]">Frequency Cap</Label>
                <Input
                  value={templateForm.frequencyCap}
                  onChange={(e) => setTemplateForm({ ...templateForm, frequencyCap: e.target.value })}
                  placeholder="e.g., Per module"
                  className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={templateForm.active}
                onCheckedChange={(checked) => setTemplateForm({ ...templateForm, active: checked })}
              />
              <Label className="text-sm text-[#1A2744]">Active</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTemplateDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">
              Cancel
            </Button>
            <Button onClick={saveTemplate} className="bg-[#5E9A64] hover:bg-[#4E8A54] text-white rounded-[10px]">
              {editingTemplate ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ==================== ADD/EDIT BROADCAST DIALOG ==================== */}
      <Dialog open={broadcastDialogOpen} onOpenChange={setBroadcastDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {isDuplicate ? 'Duplicate & Edit Broadcast' : editingBroadcast ? 'Edit Broadcast' : 'Send Broadcast'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {isDuplicate && (
              <div className="bg-[#E1EFF6] rounded-[10px] p-3 flex items-start gap-2">
                <Copy className="w-4 h-4 text-[#6BA5C4] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#1A2744]">Duplicated Broadcast</p>
                  <p className="text-[10px] text-[#7A8599] mt-0.5">This is a copy of an existing notification. Edit as needed, then send or schedule it.</p>
                </div>
              </div>
            )}
            <div>
              <Label className="text-xs text-[#7A8599]">Title</Label>
              <Input
                value={broadcastForm.title}
                onChange={(e) => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                placeholder="Broadcast title"
                className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9"
              />
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Message</Label>
              <Textarea
                value={broadcastForm.message}
                onChange={(e) => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
                placeholder="Broadcast message..."
                className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] min-h-[80px] text-sm"
                rows={3}
              />
            </div>

            {/* Delivery Type Toggle Buttons - In-App, Push & Both */}
            <div>
              <Label className="text-xs text-[#7A8599] mb-2 block">Delivery Type</Label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleDeliveryType('In-App')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-sm font-medium border-2 transition-all ${
                    broadcastForm.deliveryType.includes('In-App') && broadcastForm.deliveryType.length === 1
                      ? 'bg-[#5E9A64] text-white border-[#5E9A64] shadow-sm'
                      : broadcastForm.deliveryType.includes('In-App')
                      ? 'bg-[#5E9A64]/20 text-[#5E9A64] border-[#5E9A64]'
                      : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#5E9A64] hover:text-[#5E9A64]'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  In-App
                </button>
                <button
                  type="button"
                  onClick={() => toggleDeliveryType('Push')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-sm font-medium border-2 transition-all ${
                    broadcastForm.deliveryType.includes('Push') && broadcastForm.deliveryType.length === 1
                      ? 'bg-[#6BA5C4] text-white border-[#6BA5C4] shadow-sm'
                      : broadcastForm.deliveryType.includes('Push')
                      ? 'bg-[#6BA5C4]/20 text-[#6BA5C4] border-[#6BA5C4]'
                      : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#6BA5C4] hover:text-[#6BA5C4]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  Push
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (broadcastForm.deliveryType.length === 2) {
                      setBroadcastForm(prev => ({ ...prev, deliveryType: [] as ('In-App' | 'Push')[] }));
                    } else {
                      setBroadcastForm(prev => ({ ...prev, deliveryType: ['In-App', 'Push'] as ('In-App' | 'Push')[] }));
                    }
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-sm font-medium border-2 transition-all ${
                    broadcastForm.deliveryType.length === 2
                      ? 'bg-[#C49A2A] text-white border-[#C49A2A] shadow-sm'
                      : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#C49A2A] hover:text-[#C49A2A]'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  Both
                </button>
              </div>
              {broadcastForm.deliveryType.length === 0 && (
                <p className="text-[10px] text-[#D45B5B] mt-1">Select at least one delivery type</p>
              )}
            </div>

            {/* Destination - Where notification goes in the app */}
            <div>
              <Label className="text-xs text-[#7A8599]">Destination <span className="text-[10px] font-normal">(Where the notification navigates to in the app)</span></Label>
              <Select
                value={broadcastForm.destination}
                onValueChange={(v) => setBroadcastForm({ ...broadcastForm, destination: v, customDestination: v === 'Custom' ? broadcastForm.customDestination : '' })}
              >
                <SelectTrigger className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9">
                  <div className="flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-[#8B5FBF]" />
                    <SelectValue placeholder="Select destination screen" />
                  </div>
                </SelectTrigger>
                <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                  {notificationDestinationOptions.filter(d => d !== 'Custom').map((dest) => (
                    <SelectItem key={dest} value={dest} className="text-xs">
                      <div className="flex items-center gap-1.5">
                        <Navigation className="w-3 h-3 text-[#8B5FBF]" />
                        {dest}
                      </div>
                    </SelectItem>
                  ))}
                  <SelectItem value="Custom" className="text-xs">
                    <div className="flex items-center gap-1.5">
                      <Link2 className="w-3 h-3 text-[#C49A2A]" />
                      Custom
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              {/* Custom Destination Input - shows when "Custom" is selected */}
              {broadcastForm.destination === 'Custom' && (
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-[#C49A2A] shrink-0" />
                    <Input
                      value={broadcastForm.customDestination}
                      onChange={(e) => setBroadcastForm({ ...broadcastForm, customDestination: e.target.value })}
                      placeholder="Enter custom deep link or screen path (e.g., /modules/ortho-pro)"
                      className="bg-white border-[#C49A2A] rounded-[10px] h-9 text-sm"
                    />
                  </div>
                  <div className="flex items-start gap-1.5 ml-6">
                    <Info className="w-3 h-3 text-[#C49A2A] shrink-0 mt-0.5" />
                    <p className="text-[10px] text-[#7A8599]">
                      Enter a deep link URL or app screen path. When champions tap the notification, they will be navigated to this destination. Examples: <code className="text-[#8B5FBF]">/modules/ortho-pro</code>, <code className="text-[#8B5FBF]">/reels/123</code>, <code className="text-[#8B5FBF]">/profile/badges</code>
                    </p>
                  </div>
                </div>
              )}

              {/* Destination Preview */}
              {broadcastForm.destination && broadcastForm.destination !== 'Custom' && (
                <div className="mt-2 p-2 bg-[#F0E6F8] rounded-[8px] border border-[#8B5FBF]/20">
                  <div className="flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-[#8B5FBF]" />
                    <span className="text-[10px] font-medium text-[#8B5FBF]">Tapping this notification will navigate the champion to:</span>
                  </div>
                  <p className="text-xs font-semibold text-[#1A2744] ml-5 mt-0.5">{broadcastForm.destination}</p>
                </div>
              )}
              {broadcastForm.destination === 'Custom' && broadcastForm.customDestination.trim() && (
                <div className="mt-2 p-2 bg-[#FFF6DC] rounded-[8px] border border-[#C49A2A]/20">
                  <div className="flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5 text-[#C49A2A]" />
                    <span className="text-[10px] font-medium text-[#C49A2A]">Custom destination:</span>
                  </div>
                  <p className="text-xs font-semibold text-[#1A2744] ml-5 mt-0.5">{broadcastForm.customDestination.trim()}</p>
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs text-[#7A8599]">Target Regions</Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {regionOptions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setBroadcastForm(prev => ({
                        ...prev,
                        targetRegions: prev.targetRegions.includes(r)
                          ? prev.targetRegions.filter(x => x !== r)
                          : [...prev.targetRegions, r],
                      }));
                    }}
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      broadcastForm.targetRegions.includes(r)
                        ? 'bg-[#5E9A64] text-white border-[#5E9A64]'
                        : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#5E9A64]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Target Tiers</Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {tierOptions.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setBroadcastForm(prev => ({
                        ...prev,
                        targetTiers: prev.targetTiers.includes(t)
                          ? prev.targetTiers.filter(x => x !== t)
                          : [...prev.targetTiers, t],
                      }));
                    }}
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      broadcastForm.targetTiers.includes(t)
                        ? 'bg-[#C49A2A] text-white border-[#C49A2A]'
                        : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#C49A2A]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs text-[#7A8599]">Target Roles</Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {roleOptions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setBroadcastForm(prev => ({
                        ...prev,
                        targetRoles: prev.targetRoles.includes(r)
                          ? prev.targetRoles.filter(x => x !== r)
                          : [...prev.targetRoles, r],
                      }));
                    }}
                    className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                      broadcastForm.targetRoles.includes(r)
                        ? 'bg-[#6BA5C4] text-white border-[#6BA5C4]'
                        : 'bg-white text-[#7A8599] border-[#E8E0D4] hover:border-[#6BA5C4]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={broadcastForm.sendNow}
                onCheckedChange={(checked) => setBroadcastForm({ ...broadcastForm, sendNow: checked })}
              />
              <Label className="text-sm text-[#1A2744]">Send Now</Label>
            </div>
            {!broadcastForm.sendNow && (
              <div>
                <Label className="text-xs text-[#7A8599]">Schedule Date & Time</Label>
                <Input
                  type="datetime-local"
                  value={broadcastForm.scheduledAt}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, scheduledAt: e.target.value, status: 'Scheduled' })}
                  className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9"
                />
              </div>
            )}
            {!broadcastForm.sendNow && (
              <div>
                <Label className="text-xs text-[#7A8599]">Status</Label>
                <Select
                  value={broadcastForm.status}
                  onValueChange={(v) => setBroadcastForm({ ...broadcastForm, status: v as 'Draft' | 'Scheduled' })}
                >
                  <SelectTrigger className="mt-1 bg-white border-[#E8E0D4] rounded-[10px] h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectItem value="Draft" className="text-xs">Draft</SelectItem>
                    <SelectItem value="Scheduled" className="text-xs">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBroadcastDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">
              Cancel
            </Button>
            <Button onClick={saveBroadcast} className="bg-[#6BA5C4] hover:bg-[#5B95B4] text-white rounded-[10px]">
              {broadcastForm.sendNow ? 'Send Now' : (editingBroadcast ? 'Update' : 'Create')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
