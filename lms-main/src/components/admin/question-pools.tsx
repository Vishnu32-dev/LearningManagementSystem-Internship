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
import { useToast } from '@/hooks/use-toast';
import {
  Plus, Search, Edit2, Trash2, Eye, X, CheckSquare, AlignLeft, Minus,
  Type, Video, Image, BarChart2, Tag, ChevronRight, Database, Filter,
} from 'lucide-react';
import {
  questionPools as initialPools, type QuestionPool,
  questions, type Question, type QuestionType, questionCategories,
} from './data';

const typeIconMap: Record<QuestionType, React.ElementType> = {
  mcq: CheckSquare, multiselect: CheckSquare, truefalse: Minus,
  subjective: AlignLeft, fillblank: Type, 'video-based': Video,
  'image-based': Image, poll: BarChart2,
};

const typeColorMap: Record<QuestionType, string> = {
  mcq: '#5E9A64', multiselect: '#6BA5C4', truefalse: '#C49A2A',
  subjective: '#8B5FBF', fillblank: '#D45B5B', 'video-based': '#1A7A8A',
  'image-based': '#C47A2A', poll: '#7A6A99',
};

const typeLabelMap: Record<QuestionType, string> = {
  mcq: 'MCQ', multiselect: 'Multi-Select', truefalse: 'T/F',
  subjective: 'Subjective', fillblank: 'Fill Blank', 'video-based': 'Video',
  'image-based': 'Image', poll: 'Poll',
};

function QuestionPickerDialog({
  open, onClose, currentIds, onSave,
}: {
  open: boolean;
  onClose: () => void;
  currentIds: string[];
  onSave: (ids: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([...currentIds]);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');

  const filtered = questions.filter(q => {
    const matchCat = catFilter === 'All' || q.category === catFilter;
    const matchSearch = !search || q.text.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggle = (id: string) => {
    if (selected.includes(id)) setSelected(selected.filter(s => s !== id));
    else setSelected([...selected, id]);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-[#1A2744]">Select Questions</DialogTitle>
        </DialogHeader>
        <div className="flex gap-3 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
            <Input placeholder="Search questions..." value={search} onChange={e => setSearch(e.target.value)}
              className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
          </div>
          <Select value={catFilter} onValueChange={setCatFilter}>
            <SelectTrigger className="h-9 w-44 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              {questionCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <ScrollArea className="h-[50vh]">
          <div className="space-y-2 pr-2">
            {filtered.map(q => {
              const Icon = typeIconMap[q.type];
              const isSelected = selected.includes(q.id);
              return (
                <button key={q.id} type="button" onClick={() => toggle(q.id)}
                  className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                    isSelected ? 'border-[#5E9A64] bg-[#E6F2E8]' : 'border-[#E8E0D4] bg-white hover:bg-[#F5EFE3]'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#5E9A64] border-[#5E9A64]' : 'bg-white border-[#C8BDAE]'
                  }`}>
                    {isSelected && <span className="text-white text-[10px]">✓</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                        style={{ background: `${typeColorMap[q.type]}20`, color: typeColorMap[q.type] }}>
                        <Icon className="w-2.5 h-2.5" />{typeLabelMap[q.type]}
                      </span>
                      <span className="text-[10px] text-[#7A8599]">{q.category} • {q.difficulty} • {q.maxScore}pts</span>
                    </div>
                    <p className="text-sm text-[#1A2744] line-clamp-2">{q.text}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
        <DialogFooter>
          <span className="text-sm text-[#7A8599] mr-auto">{selected.length} selected</span>
          <Button variant="outline" onClick={onClose} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
          <Button onClick={() => { onSave(selected); onClose(); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
            Apply Selection
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const defaultForm = {
  name: '',
  description: '',
  category: 'Product Knowledge',
  tags: '',
};

export default function QuestionPools() {
  const { toast } = useToast();
  const [pools, setPools] = useState<QuestionPool[]>(initialPools);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState<QuestionPool | null>(null);
  const [viewing, setViewing] = useState<QuestionPool | null>(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [selectedQIds, setSelectedQIds] = useState<string[]>([]);

  const filtered = pools.filter(p => {
    const matchCat = catFilter === 'All' || p.category === catFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setSelectedQIds([]);
    setDialogOpen(true);
  };

  const openEdit = (pool: QuestionPool) => {
    setEditing(pool);
    setForm({
      name: pool.name,
      description: pool.description,
      category: pool.category,
      tags: pool.tags.join(', '),
    });
    setSelectedQIds([...pool.questionIds]);
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) { toast({ title: 'Pool name is required' }); return; }
    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    const now = new Date().toISOString().split('T')[0];
    if (editing) {
      setPools(pools.map(p => p.id === editing.id ? {
        ...p, name: form.name, description: form.description,
        category: form.category, tags, questionIds: selectedQIds, updatedAt: now,
      } : p));
      toast({ title: 'Pool updated', description: `${form.name} has been updated.` });
    } else {
      const newPool: QuestionPool = {
        id: `pool-${Date.now()}`,
        name: form.name, description: form.description,
        category: form.category, tags, questionIds: selectedQIds,
        usedInQuizzes: [],
        createdAt: now, updatedAt: now, createdBy: 'Admin',
      };
      setPools([...pools, newPool]);
      toast({ title: 'Pool created', description: `${form.name} is ready.` });
    }
    setDialogOpen(false);
  };

  const deletePool = (pool: QuestionPool) => {
    if (pool.usedInQuizzes.length > 0) {
      toast({ title: 'Cannot delete', description: `This pool is used in ${pool.usedInQuizzes.length} quiz(zes).` });
      return;
    }
    setPools(pools.filter(p => p.id !== pool.id));
    toast({ title: 'Pool deleted' });
  };

  const getQuestion = (id: string): Question | undefined => questions.find(q => q.id === id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Question Pools</h2>
          <p className="text-sm text-[#7A8599] mt-1">Group questions into reusable pools. Attach pools to quiz components in your modules.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Pool
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search pools..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={catFilter} onValueChange={setCatFilter}>
          <SelectTrigger className="h-9 w-44 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {questionCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Pool Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(pool => {
          const qsInPool = pool.questionIds.map(id => getQuestion(id)).filter(Boolean) as Question[];
          const typeBreakdown = qsInPool.reduce((acc, q) => {
            acc[q.type] = (acc[q.type] ?? 0) + 1; return acc;
          }, {} as Record<string, number>);
          return (
            <Card key={pool.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E1EFF6] flex items-center justify-center shrink-0">
                    <Database className="w-5 h-5 text-[#6BA5C4]" />
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]"
                      onClick={() => { setViewing(pool); setDetailOpen(true); }}>
                      <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(pool)}>
                      <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deletePool(pool)}>
                      <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                    </Button>
                  </div>
                </div>
                <h3 className="font-semibold text-[#1A2744] mb-1">{pool.name}</h3>
                <p className="text-xs text-[#7A8599] mb-3 line-clamp-2">{pool.description}</p>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 bg-[#F5EFE3] rounded-xl p-2 text-center">
                    <p className="text-lg font-bold text-[#1A2744]">{pool.questionIds.length}</p>
                    <p className="text-[10px] text-[#7A8599]">Questions</p>
                  </div>
                  <div className="flex-1 bg-[#F5EFE3] rounded-xl p-2 text-center">
                    <p className="text-lg font-bold text-[#1A2744]">{pool.usedInQuizzes.length}</p>
                    <p className="text-[10px] text-[#7A8599]">Quizzes</p>
                  </div>
                </div>

                {/* Type breakdown */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {Object.entries(typeBreakdown).map(([t, count]) => {
                    const Icon = typeIconMap[t as QuestionType];
                    return (
                      <span key={t} className="inline-flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                        style={{ background: `${typeColorMap[t as QuestionType]}20`, color: typeColorMap[t as QuestionType] }}>
                        <Icon className="w-2.5 h-2.5" />{typeLabelMap[t as QuestionType]} ×{count}
                      </span>
                    );
                  })}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {pool.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-0.5 bg-[#F5EFE3] text-[#7A8599] text-[9px] px-1.5 py-0.5 rounded-full">
                      <Tag className="w-2 h-2" />{tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-[#7A8599]">No pools found.</div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Pool' : 'Create Question Pool'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Pool Name <span className="text-[#D45B5B]">*</span></Label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Ortho Pro Quiz Pool" className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
              <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="What is this pool about?" className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[70px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {questionCategories.filter(c => c !== 'All').map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Tags</Label>
                <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                  placeholder="ortho, premium" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
            </div>

            {/* Question Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-[#1A2744] text-sm font-medium">Questions ({selectedQIds.length} selected)</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => setPickerOpen(true)}
                  className="text-xs border-[#5E9A64] text-[#5E9A64] rounded-[10px] h-7">
                  <Plus className="w-3 h-3 mr-1" /> Select Questions
                </Button>
              </div>
              {selectedQIds.length > 0 && (
                <ScrollArea className="h-36 border border-[#E8E0D4] rounded-xl bg-white p-2">
                  <div className="space-y-1.5">
                    {selectedQIds.map(id => {
                      const q = getQuestion(id);
                      if (!q) return null;
                      const Icon = typeIconMap[q.type];
                      return (
                        <div key={id} className="flex items-center gap-2 p-2 bg-[#F5EFE3] rounded-[8px]">
                          <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: typeColorMap[q.type] }} />
                          <span className="text-xs text-[#1A2744] flex-1 line-clamp-1">{q.text}</span>
                          <button type="button" onClick={() => setSelectedQIds(selectedQIds.filter(s => s !== id))}
                            className="text-[#D45B5B] hover:opacity-70 shrink-0">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Pool</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Question Picker */}
      <QuestionPickerDialog open={pickerOpen} onClose={() => setPickerOpen(false)}
        currentIds={selectedQIds} onSave={setSelectedQIds} />

      {/* Detail Dialog */}
      {viewing && (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-xl">
            <DialogHeader>
              <DialogTitle className="text-[#1A2744]">{viewing.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-[#7A8599]">{viewing.description}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ['Category', viewing.category],
                  ['Questions', viewing.questionIds.length.toString()],
                  ['Quizzes', viewing.usedInQuizzes.length.toString()],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#F5EFE3] rounded-xl p-3 text-center">
                    <p className="text-xs text-[#7A8599]">{k}</p>
                    <p className="text-sm font-bold text-[#1A2744] mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-[#7A8599] mb-2 font-medium uppercase tracking-wide">Questions in Pool</p>
                <ScrollArea className="h-52">
                  <div className="space-y-2">
                    {viewing.questionIds.map((id, i) => {
                      const q = getQuestion(id);
                      if (!q) return null;
                      const Icon = typeIconMap[q.type];
                      return (
                        <div key={id} className="flex items-start gap-2.5 p-2.5 bg-white border border-[#E8E0D4] rounded-xl">
                          <span className="text-[10px] font-bold text-[#7A8599] w-5 shrink-0 mt-0.5">{i + 1}.</span>
                          <div className="w-5 h-5 rounded-[6px] flex items-center justify-center shrink-0" style={{ background: `${typeColorMap[q.type]}20` }}>
                            <Icon className="w-3 h-3" style={{ color: typeColorMap[q.type] }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-[#1A2744] line-clamp-2">{q.text}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[9px] text-[#7A8599]">{typeLabelMap[q.type]}</span>
                              <span className="text-[9px] text-[#7A8599]">• {q.difficulty}</span>
                              <span className="text-[9px] text-[#7A8599]">• {q.maxScore}pts</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setDetailOpen(false); openEdit(viewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit Pool</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
