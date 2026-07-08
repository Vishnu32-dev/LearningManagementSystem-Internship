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
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Plus, Search, Edit2, Trash2, Eye, GripVertical, BookOpen, Award,
  X, ArrowRight, Clock, Star, Users, BarChart2, Target, Route,
} from 'lucide-react';
import {
  DndContext, closestCenter, DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  learningPaths as initialPaths, type LearningPath, type LearningPathType,
  cmsModules, type CMSModule,
  roleOptions, languageOptions, regionOptions, tierOptions, experienceOptions,
  type TargetSegment,
} from './data';

const pathTypeConfig: Record<LearningPathType, { color: string; bg: string; label: string }> = {
  Onboarding:    { color: '#5E9A64', bg: '#E6F2E8', label: 'Onboarding' },
  Certification: { color: '#C49A2A', bg: '#FFF6DC', label: 'Certification' },
  Advanced:      { color: '#D45B5B', bg: '#FDE8E8', label: 'Advanced' },
  Seasonal:      { color: '#6BA5C4', bg: '#E1EFF6', label: 'Seasonal' },
};

const statusBadge: Record<string, string> = {
  Draft:     'bg-[#F5EFE3] text-[#7A8599]',
  Published: 'bg-[#E6F2E8] text-[#5E9A64]',
  Archived:  'bg-[#E8E0D4] text-[#7A8599]',
};

function getModule(id: string): CMSModule | undefined {
  return cmsModules.find(m => m.id === id);
}

function SortableModuleCard({ moduleId, index, onRemove }: {
  moduleId: string; index: number; onRemove: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: moduleId });
  const style = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 50 : 'auto' };
  const mod = getModule(moduleId);
  return (
    <div ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 border rounded-xl bg-white transition-shadow ${isDragging ? 'shadow-lg border-[#5E9A64]' : 'border-[#E8E0D4]'}`}>
      <button {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing text-[#C8BDAE] hover:text-[#7A8599]">
        <GripVertical className="w-4 h-4" />
      </button>
      <span className="w-6 h-6 rounded-full bg-[#E6F2E8] text-[#5E9A64] text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span>
      <div className="w-7 h-7 rounded-[6px] bg-[#E6F2E8] flex items-center justify-center shrink-0">
        <BookOpen className="w-3.5 h-3.5 text-[#5E9A64]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#1A2744] truncate">{mod?.name ?? moduleId}</p>
        <p className="text-[10px] text-[#7A8599]">{mod?.estimatedMinutes ?? 0} min • {mod?.difficulty} • {mod?.xpReward} XP</p>
      </div>
      {mod?.certification && <Award className="w-3.5 h-3.5 text-[#C49A2A] shrink-0" />}
      <button onClick={() => onRemove(moduleId)} className="text-[#D45B5B] hover:opacity-70 shrink-0">
        <X className="w-4 h-4" />
      </button>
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

const defaultTarget: TargetSegment = {
  regions: [], tiers: [], roles: [], languages: [], experienceLevel: [],
};

const defaultForm = {
  name: '',
  description: '',
  type: 'Onboarding' as LearningPathType,
  xpReward: 500,
  status: 'Draft' as LearningPath['status'],
  tags: '',
  language: [] as string[],
  linearCompletion: true,
  minimumModules: 1,
  allowSkipModules: false,
};

export default function LearningPathBuilder() {
  const { toast } = useToast();
  const [paths, setPaths] = useState<LearningPath[]>(initialPaths);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState<LearningPath | null>(null);
  const [viewing, setViewing] = useState<LearningPath | null>(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([]);
  const [targetSegment, setTargetSegment] = useState<TargetSegment>({ ...defaultTarget });
  const [modulePickerOpen, setModulePickerOpen] = useState(false);
  const [moduleSearch, setModuleSearch] = useState('');

  const filtered = paths.filter(p => {
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchStatus && matchSearch;
  });

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setSelectedModuleIds([]);
    setTargetSegment({ ...defaultTarget });
    setDialogOpen(true);
  };

  const openEdit = (path: LearningPath) => {
    setEditing(path);
    setForm({
      name: path.name, description: path.description,
      type: path.type, xpReward: path.xpReward,
      status: path.status, tags: path.tags.join(', '),
      language: [...path.language],
      linearCompletion: path.rules.linearCompletion,
      minimumModules: path.rules.minimumModules,
      allowSkipModules: path.rules.allowSkipModules,
    });
    setSelectedModuleIds([...path.moduleIds]);
    setTargetSegment({ ...path.targetSegment });
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) { toast({ title: 'Path name is required' }); return; }
    if (selectedModuleIds.length === 0) { toast({ title: 'Add at least one module' }); return; }
    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    const now = new Date().toISOString().split('T')[0];
    const totalHours = selectedModuleIds.reduce((acc, id) => {
      const mod = getModule(id);
      return acc + (mod?.estimatedMinutes ?? 0);
    }, 0) / 60;

    if (editing) {
      setPaths(paths.map(p => p.id === editing.id ? {
        ...p, name: form.name, description: form.description,
        type: form.type, moduleIds: selectedModuleIds,
        rules: { linearCompletion: form.linearCompletion, minimumModules: form.minimumModules, allowSkipModules: form.allowSkipModules },
        targetSegment, xpReward: form.xpReward, status: form.status,
        tags, language: form.language, estimatedHours: Math.round(totalHours * 10) / 10, updatedAt: now,
      } : p));
      toast({ title: 'Learning path updated' });
    } else {
      const newPath: LearningPath = {
        id: `path-${Date.now()}`,
        name: form.name, description: form.description,
        type: form.type, moduleIds: selectedModuleIds,
        rules: { linearCompletion: form.linearCompletion, minimumModules: form.minimumModules, allowSkipModules: form.allowSkipModules },
        targetSegment, xpReward: form.xpReward, status: form.status,
        tags, language: form.language, estimatedHours: Math.round(totalHours * 10) / 10,
        completionRate: 0, enrolledCount: 0,
        createdAt: now, updatedAt: now, createdBy: 'Admin',
      };
      setPaths([...paths, newPath]);
      toast({ title: 'Learning path created' });
    }
    setDialogOpen(false);
  };

  const deletePath = (path: LearningPath) => {
    setPaths(paths.filter(p => p.id !== path.id));
    toast({ title: 'Learning path deleted' });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = selectedModuleIds.indexOf(active.id as string);
      const newIdx = selectedModuleIds.indexOf(over.id as string);
      setSelectedModuleIds(arrayMove(selectedModuleIds, oldIdx, newIdx));
    }
  };

  const availableModules = cmsModules.filter(m =>
    m.name.toLowerCase().includes(moduleSearch.toLowerCase()) && !selectedModuleIds.includes(m.id)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Learning Path Builder</h2>
          <p className="text-sm text-[#7A8599] mt-1">Chain modules into structured learning journeys for Onboarding, Certification, Advanced, or Seasonal programs.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Path
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search paths..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Onboarding', 'Certification', 'Advanced', 'Seasonal'].map(t => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-32 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Draft', 'Published', 'Archived'].map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} path{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Path Cards */}
      <div className="space-y-4">
        {filtered.map(path => {
          const typeCfg = pathTypeConfig[path.type];
          const modules = path.moduleIds.map(id => getModule(id)).filter(Boolean) as CMSModule[];
          return (
            <Card key={path.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: typeCfg.bg }}>
                    <Route className="w-6 h-6" style={{ color: typeCfg.color }} />
                  </div>
                  {/* Main */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
                        style={{ background: typeCfg.bg, color: typeCfg.color }}>{path.type}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge[path.status]}`}>
                        {path.status}
                      </span>
                      {path.rules.linearCompletion && (
                        <span className="text-[9px] bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full">Linear</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-[#1A2744] mb-1">{path.name}</h3>
                    <p className="text-xs text-[#7A8599] mb-3 line-clamp-2">{path.description}</p>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-4 mb-3">
                      {[
                        [path.moduleIds.length.toString(), 'modules', BookOpen],
                        [`${path.estimatedHours}h`, 'total', Clock],
                        [`${path.xpReward}`, 'XP', Star],
                        [path.enrolledCount.toString(), 'enrolled', Users],
                        [`${path.completionRate}%`, 'completed', BarChart2],
                      ].map(([val, lbl, Icon]: [string, string, any]) => (
                        <div key={lbl} className="flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 text-[#7A8599]" />
                          <span className="text-sm font-bold text-[#1A2744]">{val}</span>
                          <span className="text-[10px] text-[#7A8599]">{lbl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Module chain visual */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {modules.map((mod, i) => (
                        <React.Fragment key={mod.id}>
                          <span className="text-[10px] font-medium bg-[#F5EFE3] text-[#7A8599] px-2 py-0.5 rounded-full truncate max-w-[120px]">
                            {mod.name}
                          </span>
                          {i < modules.length - 1 && <ArrowRight className="w-3 h-3 text-[#C8BDAE] shrink-0" />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  {/* Actions */}
                  <div className="flex flex-col gap-1 shrink-0">
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]"
                      onClick={() => { setViewing(path); setDetailOpen(true); }}>
                      <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(path)}>
                      <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deletePath(path)}>
                      <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[#7A8599]">No learning paths found.</div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Learning Path' : 'Create Learning Path'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[78vh]">
            <div className="space-y-5 py-2 pr-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Path Name <span className="text-[#D45B5B]">*</span></Label>
                  <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. New Champion Onboarding Journey" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
                  <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe this learning journey..." className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[70px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Path Type</Label>
                  <Select value={form.type} onValueChange={v => setForm({ ...form, type: v as LearningPathType })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(['Onboarding', 'Certification', 'Advanced', 'Seasonal'] as LearningPathType[]).map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm({ ...form, status: v as LearningPath['status'] })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Draft', 'Published', 'Archived'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                  <Input type="number" value={form.xpReward} onChange={e => setForm({ ...form, xpReward: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Min Modules to Complete</Label>
                  <Input type="number" min={1} value={form.minimumModules}
                    onChange={e => setForm({ ...form, minimumModules: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Tags</Label>
                  <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                    placeholder="onboarding, new-champion" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>

              {/* Path Rules */}
              <div className="bg-[#F5EFE3] rounded-xl p-4 space-y-3">
                <p className="text-sm font-semibold text-[#1A2744]">Path Rules</p>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm text-[#1A2744]">Linear Completion</Label>
                    <p className="text-[10px] text-[#7A8599]">Modules must be completed in order</p>
                  </div>
                  <Switch checked={form.linearCompletion} onCheckedChange={v => setForm({ ...form, linearCompletion: v })} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm text-[#1A2744]">Allow Skip Modules</Label>
                    <p className="text-[10px] text-[#7A8599]">Champions can skip optional modules</p>
                  </div>
                  <Switch checked={form.allowSkipModules} onCheckedChange={v => setForm({ ...form, allowSkipModules: v })} />
                </div>
              </div>

              {/* Module Sequencer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-[#1A2744] text-sm font-medium">Modules ({selectedModuleIds.length})</Label>
                  <Button type="button" variant="outline" size="sm" onClick={() => setModulePickerOpen(true)}
                    className="text-xs border-[#5E9A64] text-[#5E9A64] rounded-[10px] h-7">
                    <Plus className="w-3 h-3 mr-1" /> Add Module
                  </Button>
                </div>
                {selectedModuleIds.length > 0 ? (
                  <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={selectedModuleIds} strategy={verticalListSortingStrategy}>
                      <div className="space-y-2">
                        {selectedModuleIds.map((id, i) => (
                          <SortableModuleCard key={id} moduleId={id} index={i}
                            onRemove={id => setSelectedModuleIds(selectedModuleIds.filter(m => m !== id))} />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                ) : (
                  <div className="text-center py-4 text-xs text-[#7A8599] border border-dashed border-[#E8E0D4] rounded-xl">
                    No modules added yet
                  </div>
                )}
              </div>

              {/* Target Segment */}
              <div className="space-y-4 bg-[#F5EFE3] rounded-xl p-4">
                <p className="text-sm font-semibold text-[#1A2744]">Target Segment</p>
                <MultiChip label="Regions" options={regionOptions} selected={targetSegment.regions}
                  onChange={v => setTargetSegment({ ...targetSegment, regions: v })} />
                <MultiChip label="Tiers" options={tierOptions} selected={targetSegment.tiers}
                  onChange={v => setTargetSegment({ ...targetSegment, tiers: v })} />
                <MultiChip label="Roles" options={roleOptions} selected={targetSegment.roles}
                  onChange={v => setTargetSegment({ ...targetSegment, roles: v })} />
                <MultiChip label="Languages" options={languageOptions} selected={targetSegment.languages}
                  onChange={v => setTargetSegment({ ...targetSegment, languages: v })} />
                <MultiChip label="Experience Level" options={experienceOptions} selected={targetSegment.experienceLevel}
                  onChange={v => setTargetSegment({ ...targetSegment, experienceLevel: v })} />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Path</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Module Picker */}
      <Dialog open={modulePickerOpen} onOpenChange={setModulePickerOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader><DialogTitle className="text-[#1A2744]">Add Module to Path</DialogTitle></DialogHeader>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
            <Input placeholder="Search modules..." value={moduleSearch} onChange={e => setModuleSearch(e.target.value)}
              className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
          </div>
          <ScrollArea className="h-60">
            <div className="space-y-2 pr-2">
              {availableModules.map(mod => (
                <button key={mod.id} type="button" onClick={() => {
                  setSelectedModuleIds([...selectedModuleIds, mod.id]);
                  setModulePickerOpen(false);
                }}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-[#E8E0D4] bg-white hover:bg-[#F5EFE3] transition-colors">
                  <div className="w-7 h-7 rounded-[6px] bg-[#E6F2E8] flex items-center justify-center shrink-0">
                    <BookOpen className="w-3.5 h-3.5 text-[#5E9A64]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A2744]">{mod.name}</p>
                    <p className="text-[10px] text-[#7A8599]">{mod.difficulty} • {mod.estimatedMinutes}m • {mod.xpReward} XP</p>
                  </div>
                  {mod.certification && <Award className="w-3.5 h-3.5 text-[#C49A2A] ml-auto" />}
                </button>
              ))}
              {availableModules.length === 0 && (
                <p className="text-center text-xs text-[#7A8599] py-6">No more modules to add.</p>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModulePickerOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Detail Dialog */}
      {viewing && (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#1A2744] flex items-center gap-2">
                <Route className="w-5 h-5" style={{ color: pathTypeConfig[viewing.type].color }} />
                {viewing.name}
              </DialogTitle>
            </DialogHeader>
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4">
                <p className="text-sm text-[#7A8599]">{viewing.description}</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['Type', viewing.type],
                    ['Status', viewing.status],
                    ['Modules', viewing.moduleIds.length.toString()],
                    ['Duration', `${viewing.estimatedHours}h`],
                    ['XP', `${viewing.xpReward}`],
                    ['Enrolled', viewing.enrolledCount.toString()],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F5EFE3] rounded-xl p-2.5 text-center">
                      <p className="text-[9px] text-[#7A8599] uppercase tracking-wide">{k}</p>
                      <p className="text-xs font-bold text-[#1A2744] mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>

                {/* Rules */}
                <div className="bg-[#F5EFE3] rounded-xl p-3">
                  <p className="text-xs font-semibold text-[#7A8599] uppercase tracking-wide mb-2">Path Rules</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7A8599]">Linear completion</span>
                      <span className="font-semibold text-[#1A2744]">{viewing.rules.linearCompletion ? 'Yes' : 'No'}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7A8599]">Allow skip</span>
                      <span className="font-semibold text-[#1A2744]">{viewing.rules.allowSkipModules ? 'Yes' : 'No'}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7A8599]">Min modules required</span>
                      <span className="font-semibold text-[#1A2744]">{viewing.rules.minimumModules}</span>
                    </div>
                  </div>
                </div>

                {/* Module Chain */}
                <div>
                  <p className="text-xs font-semibold text-[#7A8599] uppercase tracking-wide mb-2">Module Sequence</p>
                  <div className="space-y-2">
                    {viewing.moduleIds.map((id, i) => {
                      const mod = getModule(id);
                      return (
                        <div key={id} className="flex items-center gap-2 p-2.5 bg-white border border-[#E8E0D4] rounded-xl">
                          <span className="w-5 h-5 rounded-full bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-[#1A2744] truncate">{mod?.name ?? id}</p>
                            <p className="text-[10px] text-[#7A8599]">{mod?.difficulty} • {mod?.estimatedMinutes}m</p>
                          </div>
                          {mod?.certification && <Award className="w-3.5 h-3.5 text-[#C49A2A] shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setDetailOpen(false); openEdit(viewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit Path</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
