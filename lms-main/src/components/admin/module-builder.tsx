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
  Plus, Search, Edit2, Trash2, Eye, GripVertical, Layers, Award,
  X, ArrowRight, BookOpen, Check, Globe, Star, ChevronDown, Target,
  Clock, BarChart2, Shield, RefreshCw,
} from 'lucide-react';
import {
  DndContext, closestCenter, DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  cmsModules as initialModules, type CMSModule, type Difficulty,
  sections, type Section,
  roleOptions, languageOptions, regionOptions, tierOptions, experienceOptions,
  type TargetSegment,
} from './data';

const difficultyConfig: Record<Difficulty, { color: string; bg: string }> = {
  Beginner:     { color: '#5E9A64', bg: '#E6F2E8' },
  Intermediate: { color: '#C49A2A', bg: '#FFF6DC' },
  Advanced:     { color: '#D45B5B', bg: '#FDE8E8' },
};

const statusBadge: Record<string, string> = {
  Draft:     'bg-[#F5EFE3] text-[#7A8599]',
  Review:    'bg-[#E1EFF6] text-[#6BA5C4]',
  Published: 'bg-[#E6F2E8] text-[#5E9A64]',
  Scheduled: 'bg-[#F0E8F8] text-[#8B5FBF]',
  Archived:  'bg-[#E8E0D4] text-[#7A8599]',
};

function getSection(id: string): Section | undefined {
  return sections.find(s => s.id === id);
}

function SortableSectionCard({ sectionId, index, onRemove }: {
  sectionId: string; index: number; onRemove: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: sectionId });
  const style = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 50 : 'auto' };
  const sec = getSection(sectionId);
  return (
    <div ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 border rounded-xl bg-white transition-shadow ${isDragging ? 'shadow-lg border-[#5E9A64]' : 'border-[#E8E0D4]'}`}>
      <button {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing text-[#C8BDAE] hover:text-[#7A8599]">
        <GripVertical className="w-4 h-4" />
      </button>
      <span className="w-6 h-6 rounded-full bg-[#E1EFF6] text-[#6BA5C4] text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span>
      <div className="w-7 h-7 rounded-[6px] bg-[#E1EFF6] flex items-center justify-center shrink-0">
        <Layers className="w-3.5 h-3.5 text-[#6BA5C4]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#1A2744] truncate">{sec?.name ?? sectionId}</p>
        <p className="text-[10px] text-[#7A8599]">{sec?.estimatedMinutes ?? 0} min • {sec?.status}</p>
      </div>
      <button onClick={() => onRemove(sectionId)} className="text-[#D45B5B] hover:opacity-70 shrink-0">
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
  category: 'Product Knowledge',
  difficulty: 'Beginner' as Difficulty,
  estimatedMinutes: 30,
  certification: false,
  xpReward: 100,
  mandatory: false,
  status: 'Draft' as CMSModule['status'],
  tags: '',
  language: [] as string[],
};

export default function ModuleBuilder() {
  const { toast } = useToast();
  const [data, setData] = useState<CMSModule[]>(initialModules);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState<CMSModule | null>(null);
  const [viewing, setViewing] = useState<CMSModule | null>(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [selectedSectionIds, setSelectedSectionIds] = useState<string[]>([]);
  const [prerequisiteIds, setPrerequisiteIds] = useState<string[]>([]);
  const [targetSegment, setTargetSegment] = useState<TargetSegment>({ ...defaultTarget });
  const [sectionPickerOpen, setSectionPickerOpen] = useState(false);
  const [sectionSearch, setSectionSearch] = useState('');

  const filtered = data.filter(m => {
    const matchStatus = statusFilter === 'All' || m.status === statusFilter;
    const matchDiff = difficultyFilter === 'All' || m.difficulty === difficultyFilter;
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchDiff && matchSearch;
  });

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setSelectedSectionIds([]);
    setPrerequisiteIds([]);
    setTargetSegment({ ...defaultTarget });
    setDialogOpen(true);
  };

  const openEdit = (mod: CMSModule) => {
    setEditing(mod);
    setForm({
      name: mod.name, description: mod.description,
      category: mod.category, difficulty: mod.difficulty,
      estimatedMinutes: mod.estimatedMinutes,
      certification: mod.certification, xpReward: mod.xpReward,
      mandatory: mod.mandatory, status: mod.status,
      tags: mod.tags.join(', '), language: [...mod.language],
    });
    setSelectedSectionIds([...mod.sectionIds]);
    setPrerequisiteIds([...mod.prerequisiteModuleIds]);
    setTargetSegment({ ...mod.targetSegment });
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) { toast({ title: 'Module name is required' }); return; }
    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    const now = new Date().toISOString().split('T')[0];
    if (editing) {
      setData(data.map(m => m.id === editing.id ? {
        ...m, name: form.name, description: form.description,
        category: form.category, difficulty: form.difficulty,
        estimatedMinutes: form.estimatedMinutes,
        sectionIds: selectedSectionIds, prerequisiteModuleIds: prerequisiteIds,
        targetSegment, certification: form.certification,
        xpReward: form.xpReward, mandatory: form.mandatory, status: form.status,
        tags, language: form.language, updatedAt: now,
        version: m.version + 1,
      } : m));
      toast({ title: 'Module updated' });
    } else {
      const newMod: CMSModule = {
        id: `mod-${Date.now()}`,
        name: form.name, description: form.description,
        category: form.category, difficulty: form.difficulty,
        estimatedMinutes: form.estimatedMinutes,
        sectionIds: selectedSectionIds, prerequisiteModuleIds: prerequisiteIds,
        targetSegment, certification: form.certification,
        xpReward: form.xpReward, mandatory: form.mandatory,
        status: form.status, tags, language: form.language,
        version: 1, completionRate: 0,
        createdAt: now, updatedAt: now, publishedAt: '',
        createdBy: 'Admin',
      };
      setData([...data, newMod]);
      toast({ title: 'Module created' });
    }
    setDialogOpen(false);
  };

  const deleteMod = (mod: CMSModule) => {
    setData(data.filter(m => m.id !== mod.id));
    toast({ title: 'Module deleted' });
  };

  const handleSectionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = selectedSectionIds.indexOf(active.id as string);
      const newIdx = selectedSectionIds.indexOf(over.id as string);
      setSelectedSectionIds(arrayMove(selectedSectionIds, oldIdx, newIdx));
    }
  };

  const togglePrereq = (id: string) => {
    if (prerequisiteIds.includes(id)) setPrerequisiteIds(prerequisiteIds.filter(p => p !== id));
    else setPrerequisiteIds([...prerequisiteIds, id]);
  };

  const availableSections = sections.filter(s =>
    s.name.toLowerCase().includes(sectionSearch.toLowerCase()) && !selectedSectionIds.includes(s.id)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Module Builder</h2>
          <p className="text-sm text-[#7A8599] mt-1">Compose sections into modules with prerequisites, targeting, certification, and XP rewards.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Module
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search modules..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Draft', 'Review', 'Published', 'Scheduled', 'Archived'].map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map(d => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} module{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(mod => {
          const diffCfg = difficultyConfig[mod.difficulty];
          const secs = mod.sectionIds.map(id => getSection(id)).filter(Boolean) as Section[];
          const prereqs = mod.prerequisiteModuleIds.map(id => data.find(m => m.id === id)).filter(Boolean) as CMSModule[];
          return (
            <Card key={mod.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${diffCfg.bg} `} style={{ color: diffCfg.color }}>
                      {mod.difficulty}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge[mod.status]}`}>
                      {mod.status}
                    </span>
                    {mod.mandatory && <Shield className="w-3.5 h-3.5 text-[#D45B5B]" title="Mandatory" />}
                    {mod.certification && <Award className="w-3.5 h-3.5 text-[#C49A2A]" title="Certificate" />}
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]"
                      onClick={() => { setViewing(mod); setDetailOpen(true); }}>
                      <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(mod)}>
                      <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteMod(mod)}>
                      <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                    </Button>
                  </div>
                </div>

                <h3 className="font-semibold text-[#1A2744] mb-1">{mod.name}</h3>
                <p className="text-xs text-[#7A8599] mb-3 line-clamp-2">{mod.description}</p>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    [mod.sectionIds.length.toString(), 'Sections', Layers],
                    [`${mod.estimatedMinutes}m`, 'Duration', Clock],
                    [`${mod.xpReward}`, 'XP', Star],
                  ].map(([val, lbl, Icon]: [string, string, any]) => (
                    <div key={lbl} className="bg-[#F5EFE3] rounded-xl p-2 text-center">
                      <p className="text-sm font-bold text-[#1A2744]">{val}</p>
                      <p className="text-[9px] text-[#7A8599]">{lbl}</p>
                    </div>
                  ))}
                </div>

                {/* Completion bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-[#7A8599]">Completion</span>
                    <span className="text-[10px] font-semibold text-[#1A2744]">{mod.completionRate}%</span>
                  </div>
                  <div className="h-1.5 bg-[#E8E0D4] rounded-full overflow-hidden">
                    <div className="h-full bg-[#5E9A64] rounded-full transition-all" style={{ width: `${mod.completionRate}%` }} />
                  </div>
                </div>

                {prereqs.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[9px] text-[#7A8599]">Prereq:</span>
                    {prereqs.map(p => (
                      <span key={p.id} className="text-[9px] bg-[#F0E8F8] text-[#8B5FBF] px-1.5 py-0.5 rounded-full">{p.name}</span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-[#7A8599]">No modules found.</div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Module' : 'Create Module'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[78vh]">
            <div className="space-y-5 py-2 pr-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Module Name <span className="text-[#D45B5B]">*</span></Label>
                  <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ortho Pro Specialist Certification" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
                  <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="What does this module cover?" className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[70px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                  <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Product Knowledge', 'Sales', 'Compliance', 'Soft Skills', 'Onboarding'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Difficulty</Label>
                  <Select value={form.difficulty} onValueChange={v => setForm({ ...form, difficulty: v as Difficulty })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Beginner', 'Intermediate', 'Advanced'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm({ ...form, status: v as CMSModule['status'] })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Draft', 'Review', 'Published', 'Scheduled', 'Archived'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                  <Input type="number" value={form.xpReward} onChange={e => setForm({ ...form, xpReward: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Est. Duration (min)</Label>
                  <Input type="number" value={form.estimatedMinutes} onChange={e => setForm({ ...form, estimatedMinutes: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Tags</Label>
                  <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                    placeholder="ortho, certification" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>

              {/* Toggles */}
              <div className="bg-[#F5EFE3] rounded-xl p-4 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Switch checked={form.mandatory} onCheckedChange={v => setForm({ ...form, mandatory: v })} />
                  <Label className="text-sm text-[#1A2744]">Mandatory</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={form.certification} onCheckedChange={v => setForm({ ...form, certification: v })} />
                  <Label className="text-sm text-[#1A2744]">Issue Certificate</Label>
                </div>
              </div>

              {/* Section Picker */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-[#1A2744] text-sm font-medium">Sections ({selectedSectionIds.length})</Label>
                  <Button type="button" variant="outline" size="sm" onClick={() => setSectionPickerOpen(true)}
                    className="text-xs border-[#5E9A64] text-[#5E9A64] rounded-[10px] h-7">
                    <Plus className="w-3 h-3 mr-1" /> Add Sections
                  </Button>
                </div>
                {selectedSectionIds.length > 0 ? (
                  <DndContext collisionDetection={closestCenter} onDragEnd={handleSectionDragEnd}>
                    <SortableContext items={selectedSectionIds} strategy={verticalListSortingStrategy}>
                      <div className="space-y-2">
                        {selectedSectionIds.map((id, i) => (
                          <SortableSectionCard key={id} sectionId={id} index={i}
                            onRemove={id => setSelectedSectionIds(selectedSectionIds.filter(s => s !== id))} />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                ) : (
                  <div className="text-center py-4 text-xs text-[#7A8599] border border-dashed border-[#E8E0D4] rounded-xl">
                    No sections added yet
                  </div>
                )}
              </div>

              {/* Prerequisites */}
              <div className="space-y-2">
                <Label className="text-[#1A2744] text-sm font-medium">Prerequisites</Label>
                <div className="flex flex-wrap gap-2">
                  {data.filter(m => editing ? m.id !== editing.id : true).map(m => (
                    <button key={m.id} type="button" onClick={() => togglePrereq(m.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-colors ${
                        prerequisiteIds.includes(m.id) ? 'bg-[#8B5FBF] text-white' : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#EDE8F5]'
                      }`}>
                      {m.name}
                    </button>
                  ))}
                </div>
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
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Module</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Section Picker Mini Dialog */}
      <Dialog open={sectionPickerOpen} onOpenChange={setSectionPickerOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader><DialogTitle className="text-[#1A2744]">Add Sections</DialogTitle></DialogHeader>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
            <Input placeholder="Search sections..." value={sectionSearch} onChange={e => setSectionSearch(e.target.value)}
              className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
          </div>
          <ScrollArea className="h-60">
            <div className="space-y-2 pr-2">
              {availableSections.map(s => (
                <button key={s.id} type="button" onClick={() => {
                  setSelectedSectionIds([...selectedSectionIds, s.id]);
                  setSectionPickerOpen(false);
                }}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-[#E8E0D4] bg-white hover:bg-[#F5EFE3] transition-colors">
                  <div className="w-7 h-7 rounded-[6px] bg-[#E1EFF6] flex items-center justify-center shrink-0">
                    <Layers className="w-3.5 h-3.5 text-[#6BA5C4]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A2744]">{s.name}</p>
                    <p className="text-[10px] text-[#7A8599]">{s.estimatedMinutes} min • {s.status}</p>
                  </div>
                </button>
              ))}
              {availableSections.length === 0 && (
                <p className="text-center text-xs text-[#7A8599] py-6">No more sections to add.</p>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSectionPickerOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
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
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4">
                <p className="text-sm text-[#7A8599]">{viewing.description}</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['Difficulty', viewing.difficulty],
                    ['Status', viewing.status],
                    ['Sections', viewing.sectionIds.length.toString()],
                    ['Duration', `${viewing.estimatedMinutes}m`],
                    ['XP Reward', `${viewing.xpReward} XP`],
                    ['Completion', `${viewing.completionRate}%`],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F5EFE3] rounded-xl p-2.5 text-center">
                      <p className="text-[9px] text-[#7A8599] uppercase tracking-wide">{k}</p>
                      <p className="text-xs font-bold text-[#1A2744] mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7A8599] uppercase tracking-wide mb-2">Sections</p>
                  {viewing.sectionIds.map((id, i) => {
                    const sec = getSection(id);
                    return (
                      <div key={id} className="flex items-center gap-2 mb-1.5 p-2 bg-white border border-[#E8E0D4] rounded-xl">
                        <span className="w-5 h-5 rounded-full bg-[#E1EFF6] text-[#6BA5C4] text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                        <p className="text-xs text-[#1A2744]">{sec?.name ?? id}</p>
                        <span className="ml-auto text-[9px] text-[#7A8599]">{sec?.estimatedMinutes ?? 0}m</span>
                      </div>
                    );
                  })}
                </div>
                {viewing.prerequisiteModuleIds.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#7A8599] uppercase tracking-wide mb-2">Prerequisites</p>
                    <div className="flex flex-wrap gap-2">
                      {viewing.prerequisiteModuleIds.map(id => {
                        const mod = data.find(m => m.id === id);
                        return <span key={id} className="text-xs bg-[#F0E8F8] text-[#8B5FBF] px-2 py-0.5 rounded-full">{mod?.name ?? id}</span>;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setDetailOpen(false); openEdit(viewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit Module</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
