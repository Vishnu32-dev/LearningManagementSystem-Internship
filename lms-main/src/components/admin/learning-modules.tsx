'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Archive,
  Send,
  CheckCircle2,
  BookOpen,
  Video,
  FileText,
  HelpCircle,
  Layers,
  Zap,
  Upload,
  RotateCcw,
  Clock,
  Calendar,
  Filter,
  X,
  AlertTriangle,
  GripVertical,
  Globe,
  Shield,
  Play,
} from 'lucide-react';
import {
  learningModules,
  moduleCategories,
  type LearningModule,
  type TargetSegment,
  regionOptions,
  tierOptions,
  roleOptions,
  languageOptions,
  experienceOptions,
  videoAssets,
  assessments,
} from './data';

const statusBadgeClass: Record<string, string> = {
  Draft: 'bg-[#F5EFE3] text-[#7A8599]',
  Review: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Published: 'bg-[#E6F2E8] text-[#5E9A64]',
  Scheduled: 'bg-[#E1EFF6] text-[#6BA5C4]',
  Archived: 'bg-[#E8E0D4] text-[#7A8599]',
};

const typeIcon: Record<string, React.ElementType> = {
  Video: Video,
  PDF: FileText,
  Quiz: HelpCircle,
  Mixed: Layers,
};

function MultiSelect({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (val: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };
  return (
    <div className="space-y-1.5">
      <Label className="text-[#1A2744] text-sm font-medium">{label}</Label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full min-h-[38px] bg-white border border-[#E8E0D4] rounded-[10px] px-3 py-2 text-left text-sm flex items-center justify-between gap-1 focus:outline-none focus:ring-2 focus:ring-[#5E9A64]/30"
        >
          <span className="flex-1 flex flex-wrap gap-1">
            {selected.length === 0 ? (
              <span className="text-[#7A8599]">Select {label.toLowerCase()}</span>
            ) : (
              selected.map((s) => (
                <span key={s} className="inline-flex items-center gap-0.5 bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                  {s}
                  <X className="w-2.5 h-2.5 cursor-pointer hover:text-[#D45B5B]" onClick={(e) => { e.stopPropagation(); toggle(s); }} />
                </span>
              ))
            )}
          </span>
        </button>
        {open && (
          <div className="absolute z-50 mt-1 w-full bg-white border border-[#E8E0D4] rounded-[10px] shadow-lg max-h-40 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[#F5EFE3] transition-colors ${
                  selected.includes(opt) ? 'bg-[#E6F2E8] text-[#5E9A64] font-medium' : 'text-[#1A2744]'
                }`}
                onClick={() => toggle(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const defaultForm = {
  title: '',
  description: '',
  category: '',
  type: 'Video' as LearningModule['type'],
  xpReward: 50,
  status: 'Draft' as LearningModule['status'],
  scheduledAt: '',
  expiresAt: '',
  targetSegment: { regions: [] as string[], tiers: [] as string[], roles: [] as string[], languages: [] as string[], experienceLevel: [] as string[] } as TargetSegment,
  mandatory: false,
  language: [] as string[],
  videoId: null as number | null,
  quizId: null as number | null,
  thumbnailOverride: '',
};

export default function LearningModules() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [data, setData] = useState<LearningModule[]>(learningModules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<LearningModule | null>(null);
  const [form, setForm] = useState({ ...defaultForm });

  // Bulk operations
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [bulkAction, setBulkAction] = useState<string>('');

  const toggleSelect = (id: number) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedIds(next);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((m) => m.id)));
    }
  };

  const executeBulkAction = () => {
    if (!bulkAction || selectedIds.size === 0) return;
    const count = selectedIds.size;
    if (bulkAction === 'delete') {
      setData(data.filter((m) => !selectedIds.has(m.id)));
      toast({ title: `${count} module(s) deleted` });
    } else if (bulkAction === 'publish') {
      setData(data.map((m) => selectedIds.has(m.id) && m.status === 'Review' ? { ...m, status: 'Published' as const, publishedAt: new Date().toISOString().split('T')[0] } : m));
      toast({ title: `${count} module(s) published` });
    } else if (bulkAction === 'archive') {
      setData(data.map((m) => selectedIds.has(m.id) && (m.status === 'Published' || m.status === 'Review') ? { ...m, status: 'Archived' as const } : m));
      toast({ title: `${count} module(s) archived` });
    } else if (bulkAction === 'schedule') {
      setData(data.map((m) => selectedIds.has(m.id) && m.status === 'Draft' ? { ...m, status: 'Scheduled' as const } : m));
      toast({ title: `${count} module(s) scheduled` });
    }
    setSelectedIds(new Set());
    setBulkAction('');
  };

  const filtered = data.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase()) ||
      m.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || m.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const openDialog = (mod: LearningModule | null) => {
    setEditing(mod);
    if (mod) {
      setForm({
        title: mod.title,
        description: mod.description,
        category: mod.category,
        type: mod.type,
        xpReward: mod.xpReward,
        status: mod.status,
        scheduledAt: mod.scheduledAt,
        expiresAt: mod.expiresAt,
        targetSegment: mod.targetSegment ? { ...mod.targetSegment } : { ...defaultForm.targetSegment },
        mandatory: mod.mandatory,
        language: [...mod.language],
        videoId: mod.videoId,
        quizId: mod.quizId,
        thumbnailOverride: mod.thumbnailOverride,
      });
    } else {
      setForm({ ...defaultForm, targetSegment: { ...defaultForm.targetSegment }, language: [] });
    }
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.title.trim()) {
      toast({ title: 'Title is required', description: 'Please enter a module title.' });
      return;
    }
    if (editing) {
      setData(data.map((m) => m.id === editing.id ? {
        ...m,
        title: form.title,
        description: form.description,
        category: form.category,
        type: form.type,
        xpReward: form.xpReward,
        status: form.status,
        scheduledAt: form.scheduledAt,
        expiresAt: form.expiresAt,
        targetSegment: form.targetSegment,
        mandatory: form.mandatory,
        language: form.language,
        videoId: form.videoId,
        quizId: form.quizId,
        thumbnailOverride: form.thumbnailOverride,
        version: m.status !== form.status ? m.version : m.version,
      } : m));
      toast({ title: 'Module updated', description: `${form.title} has been updated.` });
    } else {
      const newMod: LearningModule = {
        id: Date.now(),
        title: form.title,
        description: form.description,
        category: form.category,
        type: form.type,
        xpReward: form.xpReward,
        status: form.status,
        completionRate: 0,
        scheduledAt: form.scheduledAt,
        expiresAt: form.expiresAt,
        publishedAt: '',
        targetSegment: form.targetSegment,
        mandatory: form.mandatory,
        order: data.length + 1,
        language: form.language,
        videoId: form.videoId,
        quizId: form.quizId,
        version: 1,
        thumbnailOverride: form.thumbnailOverride,
      };
      setData([...data, newMod]);
      toast({ title: 'Module created', description: `${form.title} has been created as ${form.status}.` });
    }
    setDialogOpen(false);
  };

  const changeStatus = (id: number, newStatus: LearningModule['status']) => {
    setData(data.map((m) => m.id === id ? { ...m, status: newStatus } : m));
    toast({ title: `Status changed to ${newStatus}` });
  };

  const deleteModule = (id: number) => {
    setData(data.filter((m) => m.id !== id));
    toast({ title: 'Module deleted' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Learning Modules</h2>
        <p className="text-sm text-[#7A8599] mt-1">Create and manage learning content for champions.</p>
      </div>

      {/* Filters */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              {moduleCategories.map((cat) => (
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
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search modules..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                />
              </div>
              <Button onClick={() => openDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                <Plus className="w-4 h-4 mr-1" /> Add Module
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Operations Bar */}
      {selectedIds.size > 0 && (
        <Card className="bg-[#E1EFF6] border-[#6BA5C4]/30 rounded-2xl shadow-sm">
          <CardContent className="p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#1A2744]">{selectedIds.size} selected</span>
                <Button variant="ghost" size="sm" className="h-7 text-xs text-[#7A8599]" onClick={() => setSelectedIds(new Set())}>
                  Clear
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Select value={bulkAction} onValueChange={setBulkAction}>
                  <SelectTrigger className="h-8 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                    <SelectValue placeholder="Bulk action..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="publish">Publish</SelectItem>
                    <SelectItem value="archive">Archive</SelectItem>
                    <SelectItem value="schedule">Schedule</SelectItem>
                    <SelectItem value="delete">Delete</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={executeBulkAction} disabled={!bulkAction} className="bg-[#1A2744] hover:bg-[#2D3E5F] text-white rounded-[10px] h-8 text-xs">
                  Apply
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modules Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs w-10">
                    <Checkbox
                      checked={filtered.length > 0 && selectedIds.size === filtered.length}
                      onCheckedChange={toggleSelectAll}
                      className="border-[#E8E0D4]"
                    />
                  </th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Preview</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Category</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Type</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">XP</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Completion</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Languages</th>
                  <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((mod) => {
                  const Icon = typeIcon[mod.type] || BookOpen;
                  return (
                    <tr key={mod.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                      <td className="py-3 px-3">
                        <Checkbox
                          checked={selectedIds.has(mod.id)}
                          onCheckedChange={() => toggleSelect(mod.id)}
                          className="border-[#E8E0D4]"
                        />
                      </td>
                      <td className="py-3 px-3">
                        {mod.videoId ? (
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-20 h-11 rounded-[6px] bg-gradient-to-r from-[#1A2744]/10 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                              <Play className="w-4 h-4 text-[#7A8599]" />
                            </div>
                            <span className="inline-flex items-center px-1.5 py-0.5 bg-[#E1EFF6] text-[#6BA5C4] text-[9px] font-semibold rounded-full">16:9</span>
                          </div>
                        ) : (
                          <span className="text-[#7A8599]">—</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-[8px] bg-[#E1EFF6] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-[#6BA5C4]" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium text-[#1A2744] truncate max-w-[180px]">{mod.title}</p>
                              <span className="shrink-0 inline-flex items-center justify-center bg-[#F5EFE3] text-[#7A8599] text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded-full">v{mod.version}</span>
                              {mod.mandatory && (
                                <span className="shrink-0 inline-flex items-center gap-0.5 bg-[#D45B5B]/10 text-[#D45B5B] text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
                                  <Shield className="w-2.5 h-2.5" /> Mandatory
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-[#7A8599] line-clamp-1 max-w-[200px]">{mod.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#7A8599] text-xs">{mod.category}</td>
                      <td className="py-3 px-3 text-[#7A8599] text-xs">{mod.type}</td>
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold text-xs">
                          <Zap className="w-3 h-3" />{mod.xpReward}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[mod.status]}`}>{mod.status}</span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                            <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${mod.completionRate}%` }} />
                          </div>
                          <span className="text-[10px] text-[#7A8599]">{mod.completionRate}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap gap-0.5 max-w-[120px]">
                          {mod.language.slice(0, 2).map((lang) => (
                            <span key={lang} className="inline-flex items-center gap-0.5 bg-[#E1EFF6] text-[#6BA5C4] text-[9px] font-medium px-1.5 py-0.5 rounded-full">
                              <Globe className="w-2.5 h-2.5" />{lang}
                            </span>
                          ))}
                          {mod.language.length > 2 && (
                            <span className="inline-flex items-center bg-[#F5EFE3] text-[#7A8599] text-[9px] font-medium px-1.5 py-0.5 rounded-full">
                              +{mod.language.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-0.5">
                          {mod.status === 'Draft' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="Send for Review" onClick={() => changeStatus(mod.id, 'Review')}>
                              <Send className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                          )}
                          {mod.status === 'Review' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Publish" onClick={() => changeStatus(mod.id, 'Published')}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          {mod.status === 'Draft' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="Schedule" onClick={() => changeStatus(mod.id, 'Scheduled')}>
                              <Clock className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                          )}
                          {mod.status === 'Published' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#F5EFE3]" title="Archive" onClick={() => changeStatus(mod.id, 'Archived')}>
                              <Archive className="w-3.5 h-3.5 text-[#7A8599]" />
                            </Button>
                          )}
                          {mod.status === 'Archived' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Restore to Draft" onClick={() => changeStatus(mod.id, 'Draft')}>
                              <RotateCcw className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openDialog(mod)} title="Edit">
                            <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteModule(mod.id)} title="Delete">
                            <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={10} className="py-8 text-center text-[#7A8599]">No modules found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Module Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Module' : 'Add Learning Module'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="space-y-4 py-2 pr-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Title <span className="text-[#D45B5B]">*</span></Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter module title" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Module description..." className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[80px]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {moduleCategories.filter((c) => c !== 'All').map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Type</Label>
                  <Select value={form.type} onValueChange={(v: LearningModule['type']) => setForm({ ...form, type: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Video">Video</SelectItem>
                      <SelectItem value="PDF">PDF</SelectItem>
                      <SelectItem value="Quiz">Quiz</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                  <Input type="number" value={form.xpReward} onChange={(e) => setForm({ ...form, xpReward: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                  <Select value={form.status} onValueChange={(v: LearningModule['status']) => setForm({ ...form, status: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Review">Review</SelectItem>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                      <SelectItem value="Archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Scheduled Publish & Auto Expire */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Scheduled Publish</Label>
                  <Input
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                  <p className="text-[10px] text-[#7A8599]">Leave empty to publish immediately</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Auto Expire</Label>
                  <Input
                    type="datetime-local"
                    value={form.expiresAt}
                    onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]"
                  />
                  <p className="text-[10px] text-[#7A8599]">Leave empty for no expiry</p>
                </div>
              </div>

              {/* Mandatory Toggle */}
              <div className="flex items-center justify-between bg-white/50 border border-[#E8E0D4] rounded-xl p-3">
                <div>
                  <Label className="text-[#1A2744] text-sm font-medium">Mandatory Module</Label>
                  <p className="text-[10px] text-[#7A8599] mt-0.5">Champions must complete this module</p>
                </div>
                <Switch checked={form.mandatory} onCheckedChange={(v) => setForm({ ...form, mandatory: v })} />
              </div>

              {/* Language Multi-Select */}
              <MultiSelect
                label="Languages"
                options={languageOptions}
                selected={form.language}
                onChange={(v) => setForm({ ...form, language: v })}
              />

              {/* Video Link */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Video Link</Label>
                <Select
                  value={form.videoId !== null ? String(form.videoId) : ''}
                  onValueChange={(v) => setForm({ ...form, videoId: v ? parseInt(v) : null })}
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select from video library" /></SelectTrigger>
                  <SelectContent>
                    {videoAssets.filter((va) => va.status === 'ready' && va.aspectRatio === '16:9').map((va) => (
                      <SelectItem key={va.id} value={String(va.id)}>{va.originalName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[10px] text-[#7A8599] mt-1">Only 16:9 landscape videos are available for learning modules</p>
              </div>

              {/* 16:9 Video Preview */}
              {form.videoId && (
                <div className="flex items-center gap-3">
                  <div className="w-24 h-14 rounded-[8px] bg-gradient-to-r from-[#1A2744]/10 to-[#1A2744]/5 flex items-center justify-center border border-[#E8E0D4]">
                    <Play className="w-6 h-6 text-[#7A8599]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#1A2744]">16:9 Video Preview</p>
                    <p className="text-[10px] text-[#7A8599]">Landscape orientation</p>
                    <span className="inline-flex items-center px-1.5 py-0.5 bg-[#E1EFF6] text-[#6BA5C4] text-[9px] font-semibold rounded-full">16:9</span>
                  </div>
                </div>
              )}

              {/* Quiz Link */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Quiz Link</Label>
                <Select
                  value={form.quizId !== null ? String(form.quizId) : ''}
                  onValueChange={(v) => setForm({ ...form, quizId: v ? parseInt(v) : null })}
                >
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select from assessments" /></SelectTrigger>
                  <SelectContent>
                    {assessments.map((a) => (
                      <SelectItem key={a.id} value={String(a.id)}>{a.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Target Segment */}
              <div className="border border-[#E8E0D4] rounded-xl p-3 space-y-3 bg-white/50">
                <p className="text-xs font-semibold text-[#1A2744] uppercase tracking-wider">Target Segment</p>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Regions"
                    options={regionOptions}
                    selected={form.targetSegment.regions}
                    onChange={(v) => setForm({ ...form, targetSegment: { ...form.targetSegment, regions: v } })}
                  />
                  <MultiSelect
                    label="Tiers"
                    options={tierOptions}
                    selected={form.targetSegment.tiers}
                    onChange={(v) => setForm({ ...form, targetSegment: { ...form.targetSegment, tiers: v } })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Roles"
                    options={roleOptions}
                    selected={form.targetSegment.roles}
                    onChange={(v) => setForm({ ...form, targetSegment: { ...form.targetSegment, roles: v } })}
                  />
                  <MultiSelect
                    label="Languages"
                    options={languageOptions}
                    selected={form.targetSegment.languages}
                    onChange={(v) => setForm({ ...form, targetSegment: { ...form.targetSegment, languages: v } })}
                  />
                </div>
                <MultiSelect
                  label="Experience Level"
                  options={experienceOptions}
                  selected={form.targetSegment.experienceLevel}
                  onChange={(v) => setForm({ ...form, targetSegment: { ...form.targetSegment, experienceLevel: v } })}
                />
              </div>

              {/* Thumbnail Override */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Thumbnail Override</Label>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" className="border-[#E8E0D4] rounded-[10px] text-xs h-9" onClick={() => toast({ title: 'File upload', description: 'Thumbnail upload would open file picker.' })}>
                    <Upload className="w-3.5 h-3.5 mr-1" /> Upload Thumbnail
                  </Button>
                  {form.thumbnailOverride && <span className="text-xs text-[#7A8599]">{form.thumbnailOverride}</span>}
                </div>
                <p className="text-[10px] text-[#7A8599]">Override default thumbnail. Recommended: 16:9 ratio, max 2MB.</p>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Module</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
