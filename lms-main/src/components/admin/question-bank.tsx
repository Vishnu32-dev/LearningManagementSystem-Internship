'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Plus, Search, Edit2, Trash2, Eye, CheckSquare, Image, Video,
  AlignLeft, Minus, Type, Film, BarChart2, X, Tag, GripVertical,
} from 'lucide-react';
import {
  questions as initialQuestions, type Question, type QuestionType,
  type DifficultyLevel, type QuestionOption, questionCategories,
} from './data';

const typeConfig: Record<QuestionType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  mcq:          { label: 'MCQ',            icon: CheckSquare, color: '#5E9A64', bg: '#E6F2E8' },
  multiselect:  { label: 'Multi-Select',   icon: CheckSquare, color: '#6BA5C4', bg: '#E1EFF6' },
  truefalse:    { label: 'True/False',     icon: Minus,       color: '#C49A2A', bg: '#FFF6DC' },
  subjective:   { label: 'Subjective',     icon: AlignLeft,   color: '#8B5FBF', bg: '#F0E8F8' },
  fillblank:    { label: 'Fill in Blank',  icon: Type,        color: '#D45B5B', bg: '#FDE8E8' },
  'video-based':{ label: 'Video-Based',    icon: Video,       color: '#1A7A8A', bg: '#E0F3F5' },
  'image-based':{ label: 'Image-Based',    icon: Image,       color: '#C47A2A', bg: '#F8EAD8' },
  poll:         { label: 'Poll',           icon: BarChart2,   color: '#7A6A99', bg: '#EDE8F5' },
};

const difficultyBadge: Record<DifficultyLevel, string> = {
  Easy:   'bg-[#E6F2E8] text-[#5E9A64]',
  Medium: 'bg-[#FFF6DC] text-[#C49A2A]',
  Hard:   'bg-[#FDE8E8] text-[#D45B5B]',
};

const allTypes: (QuestionType | 'all')[] = [
  'all', 'mcq', 'multiselect', 'truefalse', 'subjective', 'fillblank', 'video-based', 'image-based', 'poll',
];

const defaultOption = (): QuestionOption => ({
  id: `opt-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  text: '',
  isCorrect: false,
  weightage: 0,
});

function QuestionEditor({
  form, setForm,
}: {
  form: Partial<Question>;
  setForm: (f: Partial<Question>) => void;
}) {
  const type = form.type ?? 'mcq';

  const toggleOptionCorrect = (id: string) => {
    const opts = (form.options ?? []).map(o =>
      type === 'mcq' || type === 'truefalse'
        ? { ...o, isCorrect: o.id === id }
        : { ...o, isCorrect: o.id === id ? !o.isCorrect : o.isCorrect }
    );
    setForm({ ...form, options: opts });
  };

  const updateOption = (id: string, text: string) => {
    setForm({ ...form, options: (form.options ?? []).map(o => o.id === id ? { ...o, text } : o) });
  };

  const updateWeightage = (id: string, w: number) => {
    setForm({ ...form, options: (form.options ?? []).map(o => o.id === id ? { ...o, weightage: w } : o) });
  };

  const addOption = () => setForm({ ...form, options: [...(form.options ?? []), defaultOption()] });
  const removeOption = (id: string) => setForm({ ...form, options: (form.options ?? []).filter(o => o.id !== id) });

  const hasOptions = !['subjective', 'fillblank'].includes(type);

  return (
    <div className="space-y-4">
      {/* Question Text */}
      <div className="space-y-1.5">
        <Label className="text-[#1A2744] text-sm font-medium">Question Text <span className="text-[#D45B5B]">*</span></Label>
        <Textarea value={form.text ?? ''} onChange={e => setForm({ ...form, text: e.target.value })}
          placeholder="Enter your question here..." className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[80px]" />
      </div>

      {/* Media for video/image-based */}
      {type === 'video-based' && (
        <div className="space-y-1.5">
          <Label className="text-[#1A2744] text-sm font-medium">Video URL</Label>
          <Input value={form.videoUrl ?? ''} onChange={e => setForm({ ...form, videoUrl: e.target.value })}
            placeholder="https://cdn.sleepwell.com/..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
        </div>
      )}
      {type === 'image-based' && (
        <div className="space-y-1.5">
          <Label className="text-[#1A2744] text-sm font-medium">Image URL</Label>
          <Input value={form.imageUrl ?? ''} onChange={e => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="/images/..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
        </div>
      )}

      {/* Fill in blank */}
      {type === 'fillblank' && (
        <div className="space-y-1.5">
          <Label className="text-[#1A2744] text-sm font-medium">Correct Answer</Label>
          <Input value={form.correctAnswer ?? ''} onChange={e => setForm({ ...form, correctAnswer: e.target.value })}
            placeholder="Exact answer text..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
        </div>
      )}

      {/* True/False auto-options */}
      {type === 'truefalse' && (
        <div className="space-y-1.5">
          <Label className="text-[#1A2744] text-sm font-medium">Correct Answer</Label>
          <div className="flex gap-3">
            {['True', 'False'].map(opt => (
              <button key={opt} type="button" onClick={() => setForm({
                ...form,
                correctAnswer: opt,
                options: [
                  { id: 'tf-t', text: 'True', isCorrect: opt === 'True', weightage: 100 },
                  { id: 'tf-f', text: 'False', isCorrect: opt === 'False', weightage: 100 },
                ],
              })}
                className={`flex-1 py-2 rounded-[10px] text-sm font-medium border transition-colors ${
                  form.correctAnswer === opt ? 'border-[#5E9A64] bg-[#E6F2E8] text-[#5E9A64]' : 'border-[#E8E0D4] bg-white text-[#7A8599]'
                }`}
              >{opt}</button>
            ))}
          </div>
        </div>
      )}

      {/* Options (MCQ, Multi, Video-based, Image-based, Poll) */}
      {hasOptions && type !== 'truefalse' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-[#1A2744] text-sm font-medium">
              {type === 'poll' ? 'Poll Options' : 'Answer Options'}
            </Label>
            <Button type="button" variant="outline" size="sm" onClick={addOption}
              className="text-xs border-[#5E9A64] text-[#5E9A64] rounded-[10px] h-7">
              <Plus className="w-3 h-3 mr-1" /> Add Option
            </Button>
          </div>
          <div className="space-y-2">
            {(form.options ?? []).map((opt, i) => (
              <div key={opt.id} className="flex items-center gap-2 bg-white border border-[#E8E0D4] rounded-[10px] p-2.5">
                <GripVertical className="w-4 h-4 text-[#C8BDAE] shrink-0" />
                <span className="text-[11px] font-semibold text-[#7A8599] w-5 shrink-0">{String.fromCharCode(65 + i)}</span>
                <Input value={opt.text} onChange={e => updateOption(opt.id, e.target.value)}
                  placeholder={`Option ${String.fromCharCode(65 + i)}`}
                  className="flex-1 h-7 border-0 border-b border-[#E8E0D4] rounded-none px-0 bg-transparent text-sm focus-visible:ring-0 focus-visible:border-[#5E9A64]" />
                {type !== 'poll' && (
                  <>
                    {(type === 'multiselect') && (
                      <Input type="number" min={0} max={100} value={opt.weightage ?? 0}
                        onChange={e => updateWeightage(opt.id, parseInt(e.target.value))}
                        className="w-14 h-7 text-xs border-[#E8E0D4] rounded-[6px] text-center"
                        title="Weightage %" />
                    )}
                    <button type="button" onClick={() => toggleOptionCorrect(opt.id)}
                      className={`w-5 h-5 rounded-full border-2 shrink-0 transition-colors ${
                        opt.isCorrect ? 'bg-[#5E9A64] border-[#5E9A64]' : 'bg-white border-[#E8E0D4]'
                      }`} title="Mark as correct">
                      {opt.isCorrect && <span className="block w-full h-full text-white text-[8px] flex items-center justify-center">✓</span>}
                    </button>
                  </>
                )}
                <button type="button" onClick={() => removeOption(opt.id)} className="text-[#D45B5B] hover:opacity-70 shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Explanation */}
      {type !== 'poll' && (
        <div className="space-y-1.5">
          <Label className="text-[#1A2744] text-sm font-medium">Explanation (shown after answer)</Label>
          <Textarea value={form.explanation ?? ''} onChange={e => setForm({ ...form, explanation: e.target.value })}
            placeholder="Explain the correct answer..." className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[60px]" />
        </div>
      )}
    </div>
  );
}

export default function QuestionBank() {
  const { toast } = useToast();
  const [data, setData] = useState<Question[]>(initialQuestions);
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editing, setEditing] = useState<Question | null>(null);
  const [previewing, setPreviewing] = useState<Question | null>(null);
  const [form, setForm] = useState<Partial<Question>>({
    type: 'mcq',
    text: '',
    options: [defaultOption(), defaultOption(), defaultOption(), defaultOption()],
    difficulty: 'Easy',
    tags: [],
    category: 'Product Knowledge',
    explanation: '',
    partialScoring: false,
    negativeMarking: false,
    negativeMarkPercent: 0,
    maxScore: 10,
    estimatedSeconds: 30,
  });
  const [tagsInput, setTagsInput] = useState('');

  const typeCounts = allTypes.reduce((acc, t) => {
    acc[t as string] = t === 'all' ? data.length : data.filter(q => q.type === t).length;
    return acc;
  }, {} as Record<string, number>);

  const filtered = data.filter(q => {
    const matchType = typeFilter === 'all' || q.type === typeFilter;
    const matchDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
    const matchCat = categoryFilter === 'All' || q.category === categoryFilter;
    const matchSearch = !search || q.text.toLowerCase().includes(search.toLowerCase()) || q.tags.some(t => t.includes(search.toLowerCase()));
    return matchType && matchDiff && matchCat && matchSearch;
  });

  const openNew = (type: QuestionType = 'mcq') => {
    setEditing(null);
    const initOptions = type === 'truefalse'
      ? [{ id: 'tf-t', text: 'True', isCorrect: false }, { id: 'tf-f', text: 'False', isCorrect: false }]
      : type === 'poll' ? [defaultOption(), defaultOption(), defaultOption()]
      : ['subjective', 'fillblank'].includes(type) ? []
      : [defaultOption(), defaultOption(), defaultOption(), defaultOption()];
    setForm({
      type,
      text: '', options: initOptions, difficulty: 'Easy',
      tags: [], category: 'Product Knowledge', explanation: '',
      partialScoring: false, negativeMarking: false, negativeMarkPercent: 0,
      maxScore: 10, estimatedSeconds: 30, usedInPools: [],
    });
    setTagsInput('');
    setDialogOpen(true);
  };

  const openEdit = (q: Question) => {
    setEditing(q);
    setForm({ ...q, options: q.options.map(o => ({ ...o })) });
    setTagsInput(q.tags.join(', '));
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.text?.trim()) { toast({ title: 'Question text is required' }); return; }
    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
    const now = new Date().toISOString().split('T')[0];
    if (editing) {
      setData(data.map(q => q.id === editing.id ? {
        ...q, ...form, tags,
        updatedAt: now,
      } as Question : q));
      toast({ title: 'Question updated' });
    } else {
      const newQ: Question = {
        id: `q-${Date.now()}`,
        ...form as Question,
        tags,
        createdAt: now,
        updatedAt: now,
        createdBy: 'Admin',
        usedInPools: [],
      };
      setData([newQ, ...data]);
      toast({ title: 'Question created' });
    }
    setDialogOpen(false);
  };

  const deleteQ = (q: Question) => {
    if (q.usedInPools.length > 0) {
      toast({ title: 'Cannot delete', description: `Used in ${q.usedInPools.length} pool(s).` });
      return;
    }
    setData(data.filter(x => x.id !== q.id));
    toast({ title: 'Question deleted' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Question Bank</h2>
          <p className="text-sm text-[#7A8599] mt-1">Manage all assessment questions. Reusable across multiple quizzes and pools.</p>
        </div>
        <div className="flex gap-2">
          <Select onValueChange={v => openNew(v as QuestionType)}>
            <SelectTrigger className="h-9 bg-[#5E9A64] text-white border-0 rounded-[10px] w-auto gap-2 pr-3 hover:bg-[#3D6B42]">
              <Plus className="w-4 h-4" /><span className="text-sm">Add Question</span>
            </SelectTrigger>
            <SelectContent>
              {(Object.entries(typeConfig) as [QuestionType, typeof typeConfig[QuestionType]][]).map(([t, cfg]) => {
                const Icon = cfg.icon;
                return (
                  <SelectItem key={t} value={t}>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" style={{ color: cfg.color }} />
                      {cfg.label}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {allTypes.map(t => {
          const isActive = typeFilter === t;
          const cfg = t !== 'all' ? typeConfig[t as QuestionType] : null;
          const Icon = cfg?.icon;
          return (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                isActive ? 'bg-[#1A2744] text-white' : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              {t === 'all' ? 'All Types' : cfg?.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${isActive ? 'bg-white/20 text-white' : 'bg-[#E8E0D4] text-[#7A8599]'}`}>
                {typeCounts[t]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search questions..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger className="h-9 w-32 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {['All', 'Easy', 'Medium', 'Hard'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="h-9 w-44 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            {questionCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} question{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Questions Grid */}
      <div className="space-y-3">
        {filtered.map(q => {
          const cfg = typeConfig[q.type];
          const Icon = cfg.icon;
          return (
            <Card key={q.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: cfg.bg }}>
                    <Icon className="w-5 h-5" style={{ color: cfg.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: cfg.bg, color: cfg.color }}>
                        {cfg.label}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${difficultyBadge[q.difficulty]}`}>
                        {q.difficulty}
                      </span>
                      <span className="text-[10px] text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">{q.category}</span>
                      {q.negativeMarking && (
                        <span className="text-[10px] text-[#D45B5B] bg-[#FDE8E8] px-2 py-0.5 rounded-full">-{q.negativeMarkPercent}% neg</span>
                      )}
                      {q.partialScoring && (
                        <span className="text-[10px] text-[#C49A2A] bg-[#FFF6DC] px-2 py-0.5 rounded-full">partial</span>
                      )}
                      {q.usedInPools.length > 0 && (
                        <span className="text-[10px] text-[#6BA5C4] bg-[#E1EFF6] px-2 py-0.5 rounded-full">{q.usedInPools.length} pool{q.usedInPools.length !== 1 ? 's' : ''}</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#1A2744] line-clamp-2">{q.text}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {q.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center gap-0.5 bg-[#F5EFE3] text-[#7A8599] text-[9px] px-1.5 py-0.5 rounded-full">
                          <Tag className="w-2 h-2" />{tag}
                        </span>
                      ))}
                    </div>
                    {q.options.length > 0 && q.type !== 'truefalse' && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {q.options.slice(0, 4).map((o, i) => (
                          <span key={o.id} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            o.isCorrect ? 'bg-[#E6F2E8] text-[#5E9A64]' : 'bg-[#F5EFE3] text-[#7A8599]'
                          }`}>
                            {String.fromCharCode(65 + i)}: {o.text.length > 20 ? o.text.slice(0, 20) + '…' : o.text}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#1A2744]">{q.maxScore} pts</p>
                      <p className="text-[10px] text-[#7A8599]">~{q.estimatedSeconds}s</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]"
                        onClick={() => { setPreviewing(q); setPreviewOpen(true); }}>
                        <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(q)}>
                        <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteQ(q)}>
                        <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[#7A8599]">No questions found.</div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Question' : 'Create Question'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[75vh]">
            <div className="space-y-5 py-2 pr-3">
              {/* Type Selector */}
              {!editing && (
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Question Type</Label>
                  <div className="flex flex-wrap gap-2">
                    {(Object.entries(typeConfig) as [QuestionType, typeof typeConfig[QuestionType]][]).map(([t, cfg]) => {
                      const Icon = cfg.icon;
                      return (
                        <button key={t} type="button" onClick={() => setForm({ ...form, type: t, options: [], text: '' })}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-[11px] font-medium border transition-colors ${
                            form.type === t ? 'border-[#5E9A64] bg-[#E6F2E8] text-[#5E9A64]' : 'border-[#E8E0D4] bg-white text-[#7A8599]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />{cfg.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <QuestionEditor form={form} setForm={setForm} />

              {/* Metadata */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Difficulty</Label>
                  <Select value={form.difficulty ?? 'Easy'} onValueChange={v => setForm({ ...form, difficulty: v as DifficultyLevel })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Easy', 'Medium', 'Hard'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Max Score</Label>
                  <Input type="number" value={form.maxScore ?? 10} onChange={e => setForm({ ...form, maxScore: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Est. Time (sec)</Label>
                  <Input type="number" value={form.estimatedSeconds ?? 30} onChange={e => setForm({ ...form, estimatedSeconds: parseInt(e.target.value) })}
                    className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category ?? ''} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {questionCategories.filter(c => c !== 'All').map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Tags (comma-separated)</Label>
                <Input value={tagsInput} onChange={e => setTagsInput(e.target.value)}
                  placeholder="mattress, basics, ortho" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>

              {/* Scoring Settings */}
              {!['subjective', 'poll'].includes(form.type ?? '') && (
                <div className="bg-[#F5EFE3] rounded-xl p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#1A2744]">Scoring Settings</p>
                  {form.type === 'multiselect' && (
                    <div className="flex items-center justify-between">
                      <Label className="text-sm text-[#1A2744]">Partial Scoring</Label>
                      <Switch checked={form.partialScoring ?? false} onCheckedChange={v => setForm({ ...form, partialScoring: v })} />
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-[#1A2744]">Negative Marking</Label>
                    <Switch checked={form.negativeMarking ?? false} onCheckedChange={v => setForm({ ...form, negativeMarking: v })} />
                  </div>
                  {form.negativeMarking && (
                    <div className="flex items-center gap-3">
                      <Label className="text-sm text-[#1A2744] shrink-0">Deduction %</Label>
                      <Input type="number" min={0} max={100} value={form.negativeMarkPercent ?? 25}
                        onChange={e => setForm({ ...form, negativeMarkPercent: parseInt(e.target.value) })}
                        className="bg-white border-[#E8E0D4] rounded-[10px] w-24" />
                    </div>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Question</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      {previewing && (
        <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#1A2744] flex items-center gap-2">
                {(() => { const cfg = typeConfig[previewing.type]; const Icon = cfg.icon; return <Icon className="w-5 h-5" style={{ color: cfg.color }} />; })()}
                Question Preview
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${difficultyBadge[previewing.difficulty]}`}>
                  {previewing.difficulty}
                </span>
                <span className="text-[10px] text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">{previewing.category}</span>
                <span className="text-[10px] text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">{previewing.maxScore} pts</span>
              </div>

              {previewing.imageUrl && <img src={previewing.imageUrl} alt="Question" className="rounded-xl w-full max-h-48 object-cover" />}
              {previewing.videoUrl && <div className="bg-[#1A2744] rounded-xl p-4 text-white text-xs text-center">Video: {previewing.videoUrl}</div>}

              <p className="text-base font-semibold text-[#1A2744]">{previewing.text}</p>

              {previewing.options.length > 0 && (
                <div className="space-y-2">
                  {previewing.options.map((o, i) => (
                    <div key={o.id} className={`flex items-center gap-2 p-2.5 rounded-[10px] border ${
                      o.isCorrect ? 'border-[#5E9A64] bg-[#E6F2E8]' : 'border-[#E8E0D4] bg-white'
                    }`}>
                      <span className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        o.isCorrect ? 'bg-[#5E9A64] text-white' : 'bg-[#F5EFE3] text-[#7A8599]'
                      }`}>{String.fromCharCode(65 + i)}</span>
                      <span className="text-sm text-[#1A2744]">{o.text}</span>
                      {o.isCorrect && <span className="ml-auto text-[10px] text-[#5E9A64] font-semibold">✓ Correct</span>}
                    </div>
                  ))}
                </div>
              )}
              {previewing.correctAnswer && previewing.type === 'fillblank' && (
                <div className="bg-[#E6F2E8] rounded-[10px] p-3">
                  <p className="text-xs text-[#7A8599]">Correct Answer</p>
                  <p className="text-sm font-bold text-[#5E9A64]">{previewing.correctAnswer}</p>
                </div>
              )}
              {previewing.explanation && (
                <div className="bg-[#F5EFE3] rounded-[10px] p-3">
                  <p className="text-xs text-[#7A8599] mb-1">Explanation</p>
                  <p className="text-sm text-[#1A2744]">{previewing.explanation}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setPreviewOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setPreviewOpen(false); openEdit(previewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
