'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Upload,
  CheckCircle2,
  XCircle,
  Archive,
  Send,
  Film,
  Play,
  Clock,
  Calendar,
  Tag,
  Globe,
  Users,
  ThumbsUp,
  Share2,
  AlertCircle,
  ChevronDown,
  X,
} from 'lucide-react';
import {
  reels,
  reelCategories,
  type Reel,
  type TargetSegment,
  regionOptions,
  tierOptions,
  roleOptions,
  languageOptions,
  experienceOptions,
  videoAssets,
} from './data';

const statusBadgeClass: Record<string, string> = {
  Draft: 'bg-[#F5EFE3] text-[#7A8599]',
  Pending: 'bg-[#FFF6DC] text-[#C49A2A]',
  Approved: 'bg-[#E6F2E8] text-[#5E9A64]',
  Published: 'bg-[#5E9A64] text-white',
  Scheduled: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Archived: 'bg-[#E8E0D4] text-[#7A8599]',
};

const languageBadgeClass: Record<string, string> = {
  Hindi: 'bg-[#FFF6DC] text-[#C49A2A]',
  English: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Tamil: 'bg-[#E6F2E8] text-[#5E9A64]',
  Telugu: 'bg-[#F0E6F8] text-[#8B5FBF]',
  Kannada: 'bg-[#E0F5F3] text-[#3D9B8F]',
  Malayalam: 'bg-[#FDE8E8] text-[#D45B5B]',
  Bengali: 'bg-[#F5EFE3] text-[#7A8599]',
  Marathi: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Gujarati: 'bg-[#E6F2E8] text-[#5E9A64]',
  Punjabi: 'bg-[#FFF6DC] text-[#C49A2A]',
};

function formatSegmentSummary(segment: TargetSegment): string {
  const parts: string[] = [];
  if (segment.regions.length > 0 && !segment.regions.includes('All India')) {
    parts.push(segment.regions.slice(0, 2).join(', '));
  }
  if (segment.tiers.length > 0 && !segment.tiers.includes('All')) {
    parts.push(segment.tiers.join('/'));
  }
  return parts.length > 0 ? parts.join(', ') : 'All';
}

export default function ReelManagement() {
  const { toast } = useToast();
  const [data, setData] = useState<Reel[]>(reels);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Reel | null>(null);
  const [bulkDialogOpen, setBulkDialogOpen] = useState(false);
  const [bulkAction, setBulkAction] = useState<'approve' | 'publish' | 'schedule' | 'archive'>('approve');

  // Form state
  const [form, setForm] = useState<{
    title: string;
    category: string;
    language: string;
    tags: string;
    videoId: string;
    scheduledDate: string;
    expiresAt: string;
    status: Reel['status'];
    targetRegions: string[];
    targetTiers: string[];
    targetRoles: string[];
    targetLanguages: string[];
    targetExperience: string[];
  }>({
    title: '',
    category: '',
    language: 'Hindi',
    tags: '',
    videoId: '',
    scheduledDate: '',
    expiresAt: '',
    status: 'Draft',
    targetRegions: [],
    targetTiers: [],
    targetRoles: [],
    targetLanguages: [],
    targetExperience: [],
  });

  const statuses = ['All', 'Draft', 'Pending', 'Approved', 'Published', 'Scheduled', 'Archived'];
  const readyVideos = videoAssets.filter((v) => v.status === 'ready' && v.aspectRatio === '9:16');

  const stats = {
    total: data.length,
    published: data.filter((r) => r.status === 'Published').length,
    pending: data.filter((r) => r.status === 'Pending').length,
    scheduled: data.filter((r) => r.status === 'Scheduled').length,
    draft: data.filter((r) => r.status === 'Draft').length,
  };

  const filtered = data.filter((r) => {
    const matchSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = categoryFilter === 'All' || r.category === categoryFilter;
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchLang = languageFilter === 'All' || r.language === languageFilter;
    return matchSearch && matchCat && matchStatus && matchLang;
  });

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((r) => r.id)));
    }
  };

  const openDialog = (r: Reel | null) => {
    setEditing(r);
    if (r) {
      setForm({
        title: r.title,
        category: r.category,
        language: r.language,
        tags: r.tags.join(', '),
        videoId: r.videoId ? String(r.videoId) : '',
        scheduledDate: r.scheduledDate,
        expiresAt: r.expiresAt,
        status: r.status,
        targetRegions: r.targetSegment.regions,
        targetTiers: r.targetSegment.tiers,
        targetRoles: r.targetSegment.roles,
        targetLanguages: r.targetSegment.languages,
        targetExperience: r.targetSegment.experienceLevel,
      });
    } else {
      setForm({
        title: '',
        category: '',
        language: 'Hindi',
        tags: '',
        videoId: '',
        scheduledDate: '',
        expiresAt: '',
        status: 'Draft',
        targetRegions: [],
        targetTiers: [],
        targetRoles: [],
        targetLanguages: [],
        targetExperience: [],
      });
    }
    setDialogOpen(true);
  };

  const save = () => {
    const parsedReel = {
      ...form,
      tags: form.tags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      videoId: form.videoId ? parseInt(form.videoId) : null,
    };
    const targetSegment: TargetSegment = {
      regions: form.targetRegions,
      tiers: form.targetTiers,
      roles: form.targetRoles,
      languages: form.targetLanguages,
      experienceLevel: form.targetExperience,
    };

    if (editing) {
      setData(
        data.map((r) =>
          r.id === editing.id
            ? { ...r, ...parsedReel, targetSegment, views: r.views, thumbnail: r.thumbnail }
            : r
        )
      );
      toast({ title: 'Reel updated', description: `${form.title} has been updated.` });
    } else {
      const newR: Reel = {
        id: Date.now(),
        ...parsedReel,
        targetSegment,
        views: 0,
        thumbnail: '',
      };
      setData([...data, newR]);
      toast({ title: 'Reel added', description: `${form.title} has been created.` });
    }
    setDialogOpen(false);
  };

  const changeStatus = (id: number, newStatus: Reel['status']) => {
    setData(data.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
    toast({ title: `Reel status changed to ${newStatus}` });
  };

  const deleteReel = (id: number) => {
    setData(data.filter((r) => r.id !== id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    toast({ title: 'Reel deleted' });
  };

  const handleBulkAction = () => {
    if (selected.size === 0) return;
    const statusMap: Record<string, Reel['status']> = {
      approve: 'Approved',
      publish: 'Published',
      schedule: 'Scheduled',
      archive: 'Archived',
    };
    const newStatus = statusMap[bulkAction];
    setData(data.map((r) => (selected.has(r.id) ? { ...r, status: newStatus } : r)));
    toast({ title: `Bulk ${bulkAction}`, description: `${selected.size} reel(s) moved to ${newStatus}` });
    setSelected(new Set());
    setBulkDialogOpen(false);
  };

  const toggleArrayItem = (
    field: keyof typeof form,
    value: string,
    currentArray: string[]
  ) => {
    const newArr = currentArray.includes(value)
      ? currentArray.filter((v) => v !== value)
      : [...currentArray, value];
    setForm({ ...form, [field]: newArr });
  };

  const nineBySixteenCount = readyVideos.length;

  const statCards = [
    { label: '9:16 Reels', value: stats.total, icon: Film, color: 'text-[#1A2744]', bg: 'bg-[#F5EFE3]' },
    { label: 'Published', value: stats.published, icon: CheckCircle2, color: 'text-[#5E9A64]', bg: 'bg-[#E6F2E8]' },
    { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-[#C49A2A]', bg: 'bg-[#FFF6DC]' },
    { label: 'Scheduled', value: stats.scheduled, icon: Calendar, color: 'text-[#6BA5C4]', bg: 'bg-[#E1EFF6]' },
    { label: '9:16 Videos Ready', value: nineBySixteenCount, icon: Play, color: 'text-[#8B5FBF]', bg: 'bg-[#F0E6F8]' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Reel Management</h2>
          <p className="text-sm text-[#7A8599] mt-1">
            Manage 9:16 vertical reel content. Only portrait (9:16) videos are supported for reels.
          </p>
        </div>
        <Button
          onClick={() => openDialog(null)}
          className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9 shrink-0"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Reel
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {statCards.map((s) => (
          <Card key={s.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
                <s.icon className={`w-4.5 h-4.5 ${s.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#1A2744]">{s.value}</p>
                <p className="text-[10px] text-[#7A8599]">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter Bar */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3">
            {/* Search + Status Row */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <div className="relative flex-1 w-full sm:max-w-xs">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search reels..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm w-full"
                />
              </div>
              <Select value={languageFilter} onValueChange={setLanguageFilter}>
                <SelectTrigger className="w-full sm:w-36 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Languages</SelectItem>
                  {languageOptions.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {reelCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#5E9A64] text-white'
                      : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    statusFilter === s
                      ? 'bg-[#5E9A64] text-white'
                      : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                  }`}
                >
                  {s}
                  {s !== 'All' && (
                    <span className="ml-1 text-[10px] opacity-70">
                      ({data.filter((r) => r.status === s).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Operations */}
      {selected.size > 0 && (
        <Card className="bg-[#FFF8ED] border-[#C49A2A] rounded-2xl shadow-sm">
          <CardContent className="p-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-[#1A2744]">{selected.size} selected</span>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => {
                setBulkAction('approve');
                setBulkDialogOpen(true);
              }}
            >
              <CheckCircle2 className="w-3 h-3 mr-1" /> Bulk Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => {
                setBulkAction('publish');
                setBulkDialogOpen(true);
              }}
            >
              <Film className="w-3 h-3 mr-1" /> Bulk Publish
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => {
                setBulkAction('schedule');
                setBulkDialogOpen(true);
              }}
            >
              <Calendar className="w-3 h-3 mr-1" /> Bulk Schedule
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => {
                setBulkAction('archive');
                setBulkDialogOpen(true);
              }}
            >
              <Archive className="w-3 h-3 mr-1" /> Bulk Archive
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 rounded-[8px] text-xs ml-auto"
              onClick={() => setSelected(new Set())}
            >
              Clear selection
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Reels Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-3 w-10">
                    <Checkbox
                      checked={filtered.length > 0 && selected.size === filtered.length}
                      onCheckedChange={toggleSelectAll}
                    />
                  </th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Thumbnail</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Category</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Language</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Tags</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Scheduled</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Expires</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Views</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target</th>
                  <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((reel) => (
                  <tr
                    key={reel.id}
                    className={`border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors ${
                      selected.has(reel.id) ? 'bg-[#E1EFF6]/30' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <Checkbox
                        checked={selected.has(reel.id)}
                        onCheckedChange={() => toggleSelect(reel.id)}
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-9 h-16 rounded-[6px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                          <Play className="w-3 h-3 text-[#7A8599]" />
                        </div>
                        <span className="inline-flex items-center px-1.5 py-0.5 bg-[#F0E6F8] text-[#8B5FBF] text-[9px] font-semibold rounded-full">9:16</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-medium text-[#1A2744]">{reel.title}</span>
                    </td>
                    <td className="py-3 px-3 text-[#7A8599]">{reel.category}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          languageBadgeClass[reel.language] || 'bg-[#F5EFE3] text-[#7A8599]'
                        }`}
                      >
                        {reel.language}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        {reel.tags.slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]"
                          >
                            {tag}
                          </span>
                        ))}
                        {reel.tags.length > 2 && (
                          <span className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]">
                            +{reel.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      {reel.scheduledDate ? (
                        <div className="flex items-center gap-1 text-[#7A8599]">
                          <Clock className="w-3 h-3 text-[#6BA5C4]" />
                          <span className="text-xs">{reel.scheduledDate}</span>
                        </div>
                      ) : (
                        <span className="text-[#7A8599]">—</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {reel.expiresAt ? (
                        <span className="text-xs text-[#7A8599]">{reel.expiresAt}</span>
                      ) : (
                        <span className="text-[#7A8599]">—</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[reel.status]}`}
                      >
                        {reel.status}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[#1A2744] font-medium">{reel.views.toLocaleString()}</span>
                        {reel.views > 0 && (
                          <div className="flex items-center gap-1 text-[10px] text-[#7A8599]">
                            <ThumbsUp className="w-3 h-3" />
                            <Share2 className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs text-[#7A8599] max-w-[120px] truncate block">
                        {formatSegmentSummary(reel.targetSegment)}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center justify-end gap-1">
                        {/* Status workflow actions */}
                        {reel.status === 'Draft' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title="Submit for review"
                            onClick={() => changeStatus(reel.id, 'Pending')}
                          >
                            <Send className="w-3.5 h-3.5 text-[#C49A2A]" />
                          </Button>
                        )}
                        {(reel.status === 'Draft' || reel.status === 'Pending') && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title="Schedule"
                            onClick={() => changeStatus(reel.id, 'Scheduled')}
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                        )}
                        {reel.status === 'Pending' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title="Approve"
                            onClick={() => changeStatus(reel.id, 'Approved')}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                          </Button>
                        )}
                        {reel.status === 'Approved' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title="Publish"
                            onClick={() => changeStatus(reel.id, 'Published')}
                          >
                            <Film className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                        )}
                        {(reel.status === 'Published' || reel.status === 'Approved') && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title="Archive"
                            onClick={() => changeStatus(reel.id, 'Archived')}
                          >
                            <Archive className="w-3.5 h-3.5 text-[#7A8599]" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-[#E1EFF6]"
                          onClick={() => openDialog(reel)}
                        >
                          <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-[#FDE8E8]"
                          onClick={() => deleteReel(reel.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={12} className="py-12 text-center text-[#7A8599]">
                      <Film className="w-10 h-10 mx-auto mb-2 text-[#E8E0D4]" />
                      <p>No reels found.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Reel Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Reel' : 'Add Reel'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-white border-[#E8E0D4] rounded-[10px]"
                placeholder="Reel title"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {reelCategories
                      .filter((c) => c !== 'All')
                      .map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Language</Label>
                <Select value={form.language} onValueChange={(v) => setForm({ ...form, language: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languageOptions.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Tags (comma-separated)</Label>
              <Input
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                placeholder="tag1, tag2, ..."
                className="bg-white border-[#E8E0D4] rounded-[10px]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Video Source</Label>
              <Select value={form.videoId} onValueChange={(v) => setForm({ ...form, videoId: v })}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                  <SelectValue placeholder="Select a 9:16 portrait video" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upload-new">Upload New Video</SelectItem>
                  {readyVideos.map((v) => (
                    <SelectItem key={v.id} value={String(v.id)}>
                      {v.originalName} ({Math.floor(v.duration / 60)}m {v.duration % 60}s)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-[10px] text-[#7A8599] mt-1">Only 9:16 portrait videos are available for reels</p>
            </div>

            {form.videoId && form.videoId !== 'upload-new' && (
              <div className="flex items-center gap-3">
                <div className="w-14 h-24 rounded-[8px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center border border-[#E8E0D4]">
                  <Play className="w-5 h-5 text-[#7A8599]" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1A2744]">9:16 Reel Preview</p>
                  <p className="text-[10px] text-[#7A8599]">Portrait · 1080x1920</p>
                  <span className="inline-flex items-center px-1.5 py-0.5 bg-[#F0E6F8] text-[#8B5FBF] text-[9px] font-semibold rounded-full">9:16</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Scheduled Publish</Label>
                <Input
                  type="datetime-local"
                  value={form.scheduledDate}
                  onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Auto Expire</Label>
                <Input
                  type="datetime-local"
                  value={form.expiresAt}
                  onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                  className="bg-white border-[#E8E0D4] rounded-[10px]"
                />
              </div>
            </div>

            {/* Target Segment */}
            <div className="space-y-3 p-4 bg-white rounded-xl border border-[#E8E0D4]">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#6BA5C4]" />
                <Label className="text-[#1A2744] text-sm font-semibold">Target Segment</Label>
              </div>

              {/* Regions */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wide">Regions</p>
                <div className="flex flex-wrap gap-1.5">
                  {regionOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayItem('targetRegions', opt, form.targetRegions)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        form.targetRegions.includes(opt)
                          ? 'bg-[#5E9A64] text-white'
                          : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tiers */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wide">Tiers</p>
                <div className="flex flex-wrap gap-1.5">
                  {tierOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayItem('targetTiers', opt, form.targetTiers)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        form.targetTiers.includes(opt)
                          ? 'bg-[#C49A2A] text-white'
                          : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roles */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wide">Roles</p>
                <div className="flex flex-wrap gap-1.5">
                  {roleOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayItem('targetRoles', opt, form.targetRoles)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        form.targetRoles.includes(opt)
                          ? 'bg-[#6BA5C4] text-white'
                          : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wide">Languages</p>
                <div className="flex flex-wrap gap-1.5">
                  {languageOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayItem('targetLanguages', opt, form.targetLanguages)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        form.targetLanguages.includes(opt)
                          ? 'bg-[#8B5FBF] text-white'
                          : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#7A8599] uppercase tracking-wide">Experience</p>
                <div className="flex flex-wrap gap-1.5">
                  {experienceOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayItem('targetExperience', opt, form.targetExperience)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        form.targetExperience.includes(opt)
                          ? 'bg-[#5E9A64] text-white'
                          : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
              <Select
                value={form.status}
                onValueChange={(v: Reel['status']) => setForm({ ...form, status: v })}
              >
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Published">Published</SelectItem>
                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Bulk Action Confirmation Dialog */}
      <Dialog open={bulkDialogOpen} onOpenChange={setBulkDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              Bulk{' '}
              {bulkAction === 'approve'
                ? 'Approve'
                : bulkAction === 'publish'
                  ? 'Publish'
                  : bulkAction === 'schedule'
                    ? 'Schedule'
                    : 'Archive'}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-[#7A8599]">
            Are you sure you want to {bulkAction} {selected.size} reel(s)?
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setBulkDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBulkAction}
              className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]"
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
