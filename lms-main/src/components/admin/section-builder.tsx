'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Plus, Search, Edit2, Trash2, Eye, Video, FileText, CheckSquare, Film,
  BarChart2, ClipboardList, Award, Link2, ChevronRight, ArrowDown, Layout,
  Layers, X, Globe, CheckCircle,
} from 'lucide-react';
import {
  sections as initialSections, type Section, type SlotBinding,
  learningTemplates, type LearningTemplate, type TemplateSlot,
  learningComponents, type LearningComponent, type ComponentType,
  assets, type Asset,
  questionPools, type QuestionPool,
} from './data';

const compTypeConfig: Record<ComponentType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  video:       { label: 'Video',       icon: Video,         color: '#6BA5C4', bg: '#E1EFF6' },
  reel:        { label: 'Reel',        icon: Film,          color: '#8B5FBF', bg: '#F0E8F8' },
  pdf:         { label: 'PDF',         icon: FileText,      color: '#D45B5B', bg: '#FDE8E8' },
  quiz:        { label: 'Quiz',        icon: CheckSquare,   color: '#5E9A64', bg: '#E6F2E8' },
  poll:        { label: 'Poll',        icon: BarChart2,     color: '#C49A2A', bg: '#FFF6DC' },
  survey:      { label: 'Survey',      icon: ClipboardList, color: '#7A6A99', bg: '#EDE8F5' },
  assignment:  { label: 'Assignment',  icon: ClipboardList, color: '#1A7A8A', bg: '#E0F3F5' },
  certificate: { label: 'Certificate', icon: Award,         color: '#C47A2A', bg: '#F8EAD8' },
};

const statusBadge: Record<string, string> = {
  Draft:     'bg-[#F5EFE3] text-[#7A8599]',
  Review:    'bg-[#E1EFF6] text-[#6BA5C4]',
  Published: 'bg-[#E6F2E8] text-[#5E9A64]',
  Archived:  'bg-[#E8E0D4] text-[#7A8599]',
};

function getTemplate(id: string): LearningTemplate | undefined {
  return learningTemplates.find(t => t.id === id);
}

function getComponent(id: string | null): LearningComponent | undefined {
  if (!id) return undefined;
  return learningComponents.find(c => c.id === id);
}

function getSlotComponentLabel(comp: LearningComponent | undefined): string {
  if (!comp) return 'Not bound';
  return comp.label;
}

type SectionStatus = 'Draft' | 'Review' | 'Published' | 'Archived';

const defaultForm = {
  name: '',
  description: '',
  category: '',
  templateId: '',
  tags: '',
  language: [] as string[],
  status: 'Draft' as SectionStatus,
  estimatedMinutes: 30,
};

function SlotBindingRow({ slot, binding, onBind, filterByCategory, sectionCategory }: {
  slot: TemplateSlot;
  binding: SlotBinding | undefined;
  onBind: (slotId: string, componentId: string | null) => void;
  filterByCategory?: boolean;
  sectionCategory?: string;
}) {
  const cfg = compTypeConfig[slot.componentType];
  const Icon = cfg.icon;
  const bound = getComponent(binding?.componentId ?? null);
  const compatibleComponents = learningComponents.filter(c => {
    if (c.type !== slot.componentType) return false;
    if (filterByCategory && sectionCategory && c.category && c.category !== sectionCategory) return false;
    return true;
  });

  return (
    <div className="flex items-center gap-3 p-3 bg-white border border-[#E8E0D4] rounded-xl">
      <div className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: cfg.bg }}>
        <Icon className="w-4 h-4" style={{ color: cfg.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#1A2744]">{slot.label}</span>
          {slot.mandatory && (
            <span className="text-[9px] font-semibold bg-[#FDE8E8] text-[#D45B5B] px-1.5 py-0.5 rounded-full">Required</span>
          )}
        </div>
        <p className="text-[10px] text-[#7A8599]">{slot.completionRule}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-[#C8BDAE] shrink-0" />
      <div className="w-48 shrink-0">
        <Select value={binding?.componentId ?? '__none'} onValueChange={v => onBind(slot.id, v === '__none' ? null : v)}>
          <SelectTrigger className="h-8 text-xs bg-[#F5EFE3] border-[#E8E0D4] rounded-[8px]">
            <SelectValue placeholder="Select content..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__none">— Not Bound —</SelectItem>
            {compatibleComponents.map(c => (
              <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {binding?.componentId ? (
        <CheckCircle className="w-4 h-4 text-[#5E9A64] shrink-0" />
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-[#C8BDAE] shrink-0" />
      )}
    </div>
  );
}

function MultiChip({ label, options, selected, onChange }: { label: string; options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) onChange(selected.filter(s => s !== opt));
    else onChange([...selected, opt]);
  };
  return (
    <div className="space-y-1.5">
      <Label className="text-[#1A2744] text-sm font-medium">{label}</Label>
      <div className="flex flex-wrap gap-1.5">
        {options.map(opt => (
          <button key={opt} type="button" onClick={() => toggle(opt)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-colors ${
              selected.includes(opt) ? 'bg-[#5E9A64] text-white' : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
            }`}
          >{opt}</button>
        ))}
      </div>
    </div>
  );
}

export default function SectionBuilder() {
  const { toast } = useToast();
  const [data, setData] = useState<Section[]>(initialSections);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState<Section | null>(null);
  const [viewing, setViewing] = useState<Section | null>(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [bindings, setBindings] = useState<SlotBinding[]>([]);
  const [filterByCategory, setFilterByCategory] = useState(true);

  const languages = ['Hindi', 'English', 'Tamil', 'Telugu', 'Bengali', 'Marathi'];

  const filtered = data.filter(s => {
    const matchStatus = statusFilter === 'All' || s.status === statusFilter;
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const selectedTemplate = learningTemplates.find(t => t.id === form.templateId);

  const initBindings = (templateId: string) => {
    const tmpl = learningTemplates.find(t => t.id === templateId);
    if (!tmpl) return [];
    return tmpl.slots.map(slot => ({ slotId: slot.id, componentId: null }));
  };

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setBindings([]);
    setDialogOpen(true);
  };

  const openEdit = (section: Section) => {
    setEditing(section);
    setForm({
      name: section.name,
      description: section.description,
      category: section.category || '',
      templateId: section.templateId,
      tags: section.tags.join(', '),
      language: [...section.language],
      status: section.status,
      estimatedMinutes: section.estimatedMinutes,
    });
    setBindings(section.slotBindings.map(b => ({ ...b })));
    setDialogOpen(true);
  };

  const onBind = (slotId: string, componentId: string | null) => {
    setBindings(prev => {
      const exists = prev.find(b => b.slotId === slotId);
      if (exists) return prev.map(b => b.slotId === slotId ? { ...b, componentId } : b);
      return [...prev, { slotId, componentId }];
    });
  };

  const save = () => {
    if (!form.name.trim()) { toast({ title: 'Section name is required' }); return; }
    if (!form.templateId) { toast({ title: 'Please select a template' }); return; }
    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    const now = new Date().toISOString().split('T')[0];
    if (editing) {
      setData(data.map(s => s.id === editing.id ? {
        ...s, name: form.name, description: form.description,
        category: form.category,
        templateId: form.templateId, slotBindings: bindings, tags,
        language: form.language, status: form.status,
        estimatedMinutes: form.estimatedMinutes, updatedAt: now,
      } : s));
      toast({ title: 'Section updated' });
    } else {
      const newSection: Section = {
        id: `sec-${Date.now()}`,
        name: form.name, description: form.description,
        category: form.category,
        templateId: form.templateId, slotBindings: bindings, tags,
        language: form.language, status: form.status,
        estimatedMinutes: form.estimatedMinutes,
        usageCount: 0, createdAt: now, updatedAt: now, createdBy: 'Admin',
      };
      setData([newSection, ...data]);
      toast({ title: 'Section created' });
    }
    setDialogOpen(false);
  };

  const deleteSection = (s: Section) => {
    if (s.usageCount > 0) {
      toast({ title: 'Cannot delete', description: `Used in ${s.usageCount} module(s).` });
      return;
    }
    setData(data.filter(x => x.id !== s.id));
    toast({ title: 'Section deleted' });
  };

  const changeStatus = (id: string, status: SectionStatus) => {
    setData(data.map(s => s.id === id ? { ...s, status } : s));
    toast({ title: `Status changed to ${status}` });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Section Builder</h2>
          <p className="text-sm text-[#7A8599] mt-1">Bind learning templates to real content. Each section fills a template's slots with actual assets and quizzes.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Section
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search sections..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Draft', 'Review', 'Published', 'Archived'].map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} section{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Sections Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Section</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Template</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Slots Bound</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Duration</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Usage</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-right py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(section => {
                  const tmpl = getTemplate(section.templateId);
                  const bound = section.slotBindings.filter(b => b.componentId).length;
                  const total = section.slotBindings.length;
                  return (
                    <tr key={section.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-[8px] bg-[#E1EFF6] flex items-center justify-center shrink-0">
                            <Layers className="w-4 h-4 text-[#6BA5C4]" />
                          </div>
                          <div>
                            <p className="font-medium text-[#1A2744] text-sm">{section.name}</p>
                            <div className="flex flex-wrap gap-1 mt-0.5">
                              {section.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] text-[9px] px-1.5 py-0.5 rounded-full">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">
                          {tmpl?.name ?? 'Unknown'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <div className="h-1.5 w-24 bg-[#E8E0D4] rounded-full overflow-hidden">
                            <div className="h-full bg-[#5E9A64] rounded-full" style={{ width: total > 0 ? `${(bound / total) * 100}%` : '0%' }} />
                          </div>
                          <span className="text-xs text-[#7A8599]">{bound}/{total}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#7A8599]">{section.estimatedMinutes} min</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-0.5">
                          {section.language.map(l => (
                            <span key={l} className="bg-[#E1EFF6] text-[#6BA5C4] text-[9px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                              <Globe className="w-2 h-2" />{l}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#7A8599]">{section.usageCount} module{section.usageCount !== 1 ? 's' : ''}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge[section.status]}`}>
                          {section.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-0.5">
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]"
                            onClick={() => { setViewing(section); setDetailOpen(true); }}>
                            <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(section)}>
                            <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                          </Button>
                          {section.status === 'Draft' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="Submit for Review"
                              onClick={() => changeStatus(section.id, 'Review')}>
                              <CheckCircle className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                          )}
                          {section.status === 'Review' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Publish"
                              onClick={() => changeStatus(section.id, 'Published')}>
                              <CheckCircle className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteSection(section)}>
                            <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="py-10 text-center text-[#7A8599] text-sm">No sections found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Section' : 'Create Section'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[75vh]">
            <div className="space-y-5 py-2 pr-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Section Name <span className="text-[#D45B5B]">*</span></Label>
                  <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Mattress Fundamentals — Core Section" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
                  <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="What does this section cover?" className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[60px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Template <span className="text-[#D45B5B]">*</span></Label>
                  <Select value={form.templateId} onValueChange={v => {
                    setForm({ ...form, templateId: v });
                    setBindings(initBindings(v));
                  }}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select template" /></SelectTrigger>
                    <SelectContent>
                      {learningTemplates.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                  <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {['Product Knowledge', 'Sales', 'Compliance', 'Soft Skills'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm({ ...form, status: v as SectionStatus })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Draft', 'Review', 'Published', 'Archived'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Est. Duration (min)</Label>
                  <Input type="number" value={form.estimatedMinutes} onChange={e => setForm({ ...form, estimatedMinutes: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Tags</Label>
                  <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                    placeholder="mattress, basics" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>

              <MultiChip label="Languages" options={languages} selected={form.language}
                onChange={v => setForm({ ...form, language: v })} />

              {/* Slot Bindings */}
              {selectedTemplate && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <Label className="text-[#1A2744] text-sm font-medium">Bind Content to Slots</Label>
                    <div className="flex items-center gap-4">
                      {form.category && (
                        <div className="flex items-center gap-2">
                          <Switch checked={filterByCategory} onCheckedChange={setFilterByCategory} />
                          <span className="text-[10px] text-[#7A8599]">Filter by Category</span>
                        </div>
                      )}
                      <span className="text-[10px] text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">
                        {bindings.filter(b => b.componentId).length}/{selectedTemplate.slots.length} bound
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {selectedTemplate.slots.sort((a, b) => a.order - b.order).map((slot, i) => (
                      <React.Fragment key={slot.id}>
                        <SlotBindingRow
                          slot={slot}
                          binding={bindings.find(b => b.slotId === slot.id)}
                          onBind={onBind}
                          filterByCategory={filterByCategory}
                          sectionCategory={form.category}
                        />
                        {i < selectedTemplate.slots.length - 1 && (
                          <div className="flex justify-center">
                            <ArrowDown className="w-4 h-4 text-[#C8BDAE]" />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Section</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Detail Dialog */}
      {viewing && (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#1A2744]">{viewing.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-[#7A8599]">{viewing.description || 'No description.'}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ['Template', getTemplate(viewing.templateId)?.name ?? '—'],
                  ['Duration', `${viewing.estimatedMinutes} min`],
                  ['Status', viewing.status],
                  ['Modules Used', viewing.usageCount.toString()],
                  ['Created', viewing.createdAt],
                  ['Updated', viewing.updatedAt],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#F5EFE3] rounded-xl p-2.5 text-center">
                    <p className="text-[9px] text-[#7A8599] uppercase tracking-wide">{k}</p>
                    <p className="text-xs font-semibold text-[#1A2744] mt-0.5 truncate">{v}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-[#7A8599] font-medium uppercase tracking-wide mb-2">Slot Bindings</p>
                <div className="space-y-2">
                  {viewing.slotBindings.map(b => {
                    const tmpl = getTemplate(viewing.templateId);
                    const slot = tmpl?.slots.find(s => s.id === b.slotId);
                    const comp = getComponent(b.componentId);
                    if (!slot) return null;
                    const cfg = compTypeConfig[slot.componentType];
                    const Icon = cfg.icon;
                    return (
                      <div key={b.slotId} className="flex items-center gap-3 p-2.5 bg-white border border-[#E8E0D4] rounded-xl">
                        <div className="w-7 h-7 rounded-[6px] flex items-center justify-center shrink-0" style={{ background: cfg.bg }}>
                          <Icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#1A2744] truncate">{slot.label}</p>
                          <p className="text-[10px] text-[#7A8599]">{slot.completionRule}</p>
                        </div>
                        <div className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          comp ? 'bg-[#E6F2E8] text-[#5E9A64]' : 'bg-[#F5EFE3] text-[#7A8599]'
                        }`}>
                          {comp ? <CheckCircle className="w-3 h-3" /> : null}
                          {comp ? comp.label : 'Not bound'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setDetailOpen(false); openEdit(viewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit Section</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
