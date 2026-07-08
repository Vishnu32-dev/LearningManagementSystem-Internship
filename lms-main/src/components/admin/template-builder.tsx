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
  Plus, Edit2, Trash2, GripVertical, Video, FileText, CheckSquare, Film,
  BarChart2, ClipboardList, Award, X, Layout, ArrowDown, Save, Eye,
} from 'lucide-react';
import {
  DndContext, closestCenter, DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { learningTemplates as initialTemplates, type LearningTemplate, type TemplateSlot, type ComponentType } from './data';

const componentTypes: { type: ComponentType; label: string; icon: React.ElementType; color: string; bg: string }[] = [
  { type: 'video',       label: 'Video',       icon: Video,         color: '#6BA5C4', bg: '#E1EFF6' },
  { type: 'reel',        label: 'Reel',        icon: Film,          color: '#8B5FBF', bg: '#F0E8F8' },
  { type: 'pdf',         label: 'PDF',         icon: FileText,      color: '#D45B5B', bg: '#FDE8E8' },
  { type: 'quiz',        label: 'Quiz',        icon: CheckSquare,   color: '#5E9A64', bg: '#E6F2E8' },
  { type: 'poll',        label: 'Poll',        icon: BarChart2,     color: '#C49A2A', bg: '#FFF6DC' },
  { type: 'survey',      label: 'Survey',      icon: ClipboardList, color: '#7A6A99', bg: '#EDE8F5' },
  { type: 'assignment',  label: 'Assignment',  icon: ClipboardList, color: '#1A7A8A', bg: '#E0F3F5' },
  { type: 'certificate', label: 'Certificate', icon: Award,         color: '#C47A2A', bg: '#F8EAD8' },
];

function getTypeConfig(type: ComponentType) {
  return componentTypes.find(c => c.type === type)!;
}

function newSlot(type: ComponentType, order: number): TemplateSlot {
  const cfg = getTypeConfig(type);
  return {
    id: `slot-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    order,
    componentType: type,
    label: cfg.label + ' Component',
    mandatory: true,
    completionRule: cfg.type === 'video' ? 'Watch 80%' : cfg.type === 'quiz' ? 'Pass at 70%' : cfg.type === 'pdf' ? 'View PDF' : 'Complete',
  };
}

function SortableSlot({ slot, onDelete, onChange }: {
  slot: TemplateSlot;
  onDelete: (id: string) => void;
  onChange: (id: string, field: keyof TemplateSlot, val: string | boolean) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: slot.id });
  const style = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 50 : 'auto' };
  const cfg = getTypeConfig(slot.componentType);
  const Icon = cfg.icon;
  return (
    <div ref={setNodeRef} style={style} className={`flex items-start gap-3 p-3 border rounded-xl bg-white transition-shadow ${isDragging ? 'shadow-lg border-[#5E9A64]' : 'border-[#E8E0D4] hover:border-[#C8BDAE]'}`}>
      <button {...listeners} {...attributes} className="mt-1 cursor-grab active:cursor-grabbing text-[#C8BDAE] hover:text-[#7A8599]">
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: cfg.bg }}>
        <Icon className="w-4 h-4" style={{ color: cfg.color }} />
      </div>
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: cfg.bg, color: cfg.color }}>
            <Icon className="w-3 h-3" />{cfg.label}
          </span>
          <Input value={slot.label} onChange={e => onChange(slot.id, 'label', e.target.value)}
            placeholder="Slot label..." className="h-7 text-xs border-[#E8E0D4] rounded-[8px] flex-1" />
        </div>
        <div className="flex items-center gap-3">
          <Input value={slot.completionRule} onChange={e => onChange(slot.id, 'completionRule', e.target.value)}
            placeholder="Completion rule..." className="h-7 text-xs border-[#E8E0D4] rounded-[8px] flex-1" />
          <div className="flex items-center gap-1.5 shrink-0">
            <Switch checked={slot.mandatory} onCheckedChange={v => onChange(slot.id, 'mandatory', v)} className="scale-75" />
            <span className="text-[10px] text-[#7A8599]">Mandatory</span>
          </div>
        </div>
      </div>
      <button onClick={() => onDelete(slot.id)} className="text-[#D45B5B] hover:opacity-70 mt-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function TemplateBuilder() {
  const { toast } = useToast();
  const [templates, setTemplates] = useState<LearningTemplate[]>(initialTemplates);
  const [activeTemplate, setActiveTemplate] = useState<LearningTemplate | null>(initialTemplates[0]);
  const [slots, setSlots] = useState<TemplateSlot[]>(initialTemplates[0]?.slots ? [...initialTemplates[0].slots] : []);
  const [isDirty, setIsDirty] = useState(false);
  const [metaDialog, setMetaDialog] = useState(false);
  const [metaForm, setMetaForm] = useState({ name: '', description: '', category: '' });
  const [isNewTemplate, setIsNewTemplate] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<LearningTemplate | null>(null);

  const loadTemplate = (tmpl: LearningTemplate) => {
    setActiveTemplate(tmpl);
    setSlots(tmpl.slots.map(s => ({ ...s })).sort((a, b) => a.order - b.order));
    setIsDirty(false);
  };

  const startNew = () => {
    setMetaForm({ name: '', description: '', category: 'Product Knowledge' });
    setIsNewTemplate(true);
    setMetaDialog(true);
  };

  const createTemplate = () => {
    if (!metaForm.name.trim()) { toast({ title: 'Template name required' }); return; }
    const newT: LearningTemplate = {
      id: `tmpl-${Date.now()}`,
      name: metaForm.name, description: metaForm.description,
      category: metaForm.category, slots: [],
      usageCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      createdBy: 'Admin',
    };
    const updated = [...templates, newT];
    setTemplates(updated);
    loadTemplate(newT);
    setMetaDialog(false);
    setIsNewTemplate(false);
    setSlots([]);
    setIsDirty(false);
    toast({ title: 'Template created', description: 'Start adding slots to the canvas.' });
  };

  const saveTemplate = () => {
    if (!activeTemplate) return;
    const updatedSlots = slots.map((s, i) => ({ ...s, order: i + 1 }));
    const updated = templates.map(t => t.id === activeTemplate.id ? {
      ...t, slots: updatedSlots, updatedAt: new Date().toISOString().split('T')[0],
    } : t);
    setTemplates(updated);
    setActiveTemplate({ ...activeTemplate, slots: updatedSlots });
    setIsDirty(false);
    toast({ title: 'Template saved', description: `${activeTemplate.name} saved with ${updatedSlots.length} slot(s).` });
  };

  const addSlot = (type: ComponentType) => {
    const newS = newSlot(type, slots.length + 1);
    setSlots([...slots, newS]);
    setIsDirty(true);
  };

  const deleteSlot = (id: string) => {
    setSlots(slots.filter(s => s.id !== id));
    setIsDirty(true);
  };

  const changeSlot = (id: string, field: keyof TemplateSlot, val: string | boolean) => {
    setSlots(slots.map(s => s.id === id ? { ...s, [field]: val } : s));
    setIsDirty(true);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = slots.findIndex(s => s.id === active.id);
      const newIndex = slots.findIndex(s => s.id === over.id);
      setSlots(arrayMove(slots, oldIndex, newIndex));
      setIsDirty(true);
    }
  };

  const deleteTemplate = (tmpl: LearningTemplate) => {
    if (tmpl.usageCount > 0) {
      toast({ title: 'Cannot delete', description: `Template is used in ${tmpl.usageCount} section(s).` });
      return;
    }
    const remaining = templates.filter(t => t.id !== tmpl.id);
    setTemplates(remaining);
    if (activeTemplate?.id === tmpl.id) {
      const next = remaining[0] ?? null;
      if (next) loadTemplate(next);
      else { setActiveTemplate(null); setSlots([]); }
    }
    setDeleteDialog(null);
    toast({ title: 'Template deleted' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Template Builder</h2>
          <p className="text-sm text-[#7A8599] mt-1">Design reusable learning templates by composing ordered component slots via drag-and-drop.</p>
        </div>
        <Button onClick={startNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Template
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Template List Panel */}
        <div className="space-y-3">
          <p className="text-xs text-[#7A8599] font-semibold uppercase tracking-wide">Saved Templates</p>
          <div className="space-y-2">
            {templates.map(tmpl => (
              <div key={tmpl.id}
                className={`group flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  activeTemplate?.id === tmpl.id ? 'border-[#5E9A64] bg-[#E6F2E8]' : 'border-[#E8E0D4] bg-[#FFF8ED] hover:border-[#C8BDAE]'
                }`}
                onClick={() => loadTemplate(tmpl)}
              >
                <div className="w-8 h-8 rounded-[8px] bg-[#F5EFE3] flex items-center justify-center shrink-0">
                  <Layout className="w-4 h-4 text-[#7A8599]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A2744] truncate">{tmpl.name}</p>
                  <p className="text-[10px] text-[#7A8599]">{tmpl.slots.length} slot{tmpl.slots.length !== 1 ? 's' : ''} • used {tmpl.usageCount}×</p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 text-[#D45B5B] hover:opacity-70 shrink-0 transition-opacity"
                  onClick={e => { e.stopPropagation(); setDeleteDialog(tmpl); }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {templates.length === 0 && (
              <p className="text-xs text-[#7A8599] text-center py-6">No templates yet.</p>
            )}
          </div>
        </div>

        {/* Canvas */}
        <div className="space-y-4">
          {activeTemplate ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-[#1A2744]">{activeTemplate.name}</h3>
                  <p className="text-xs text-[#7A8599]">{activeTemplate.category} • {activeTemplate.description}</p>
                </div>
                <Button onClick={saveTemplate} disabled={!isDirty}
                  className={`rounded-[10px] text-sm ${isDirty ? 'bg-[#5E9A64] hover:bg-[#3D6B42] text-white' : 'bg-[#E8E0D4] text-[#7A8599] cursor-not-allowed'}`}>
                  <Save className="w-4 h-4 mr-1.5" /> Save Template
                </Button>
              </div>

              {/* Component Palette */}
              <div className="bg-[#F5EFE3] rounded-xl p-3">
                <p className="text-xs text-[#7A8599] font-semibold uppercase tracking-wide mb-2">Component Palette — click to add slot</p>
                <div className="flex flex-wrap gap-2">
                  {componentTypes.map(cfg => {
                    const Icon = cfg.icon;
                    return (
                      <button key={cfg.type} onClick={() => addSlot(cfg.type)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all hover:scale-105 hover:shadow-sm"
                        style={{ background: cfg.bg, color: cfg.color }}>
                        <Icon className="w-3.5 h-3.5" />{cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slots Canvas */}
              <div className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-2xl p-4 min-h-[300px]">
                {slots.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-[#7A8599]">
                    <Layout className="w-10 h-10 mb-2 opacity-30" />
                    <p className="text-sm">Click a component above to add your first slot</p>
                  </div>
                ) : (
                  <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={slots.map(s => s.id)} strategy={verticalListSortingStrategy}>
                      <div className="space-y-2">
                        {slots.map((slot, i) => (
                          <React.Fragment key={slot.id}>
                            <SortableSlot slot={slot} onDelete={deleteSlot} onChange={changeSlot} />
                            {i < slots.length - 1 && (
                              <div className="flex items-center justify-center py-0.5">
                                <ArrowDown className="w-4 h-4 text-[#C8BDAE]" />
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}
              </div>

              {slots.length > 0 && (
                <div className="bg-[#E6F2E8] rounded-xl p-3 text-center">
                  <p className="text-xs text-[#5E9A64] font-medium">
                    {slots.length} slot{slots.length !== 1 ? 's' : ''} • {slots.filter(s => s.mandatory).length} mandatory
                    {isDirty && ' • Unsaved changes'}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-[#7A8599] bg-[#FFF8ED] border border-[#E8E0D4] rounded-2xl">
              <Layout className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">Select a template or create a new one</p>
            </div>
          )}
        </div>
      </div>

      {/* Meta Dialog */}
      <Dialog open={metaDialog} onOpenChange={setMetaDialog}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">New Template</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Template Name <span className="text-[#D45B5B]">*</span></Label>
              <Input value={metaForm.name} onChange={e => setMetaForm({ ...metaForm, name: e.target.value })}
                placeholder="e.g. Video → Quiz → PDF" className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
              <Textarea value={metaForm.description} onChange={e => setMetaForm({ ...metaForm, description: e.target.value })}
                placeholder="What is this template for?" className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[70px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
              <Select value={metaForm.category} onValueChange={v => setMetaForm({ ...metaForm, category: v })}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {['Product Knowledge', 'Sales', 'Compliance', 'Soft Skills', 'Onboarding'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMetaDialog(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={createTemplate} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Create Template</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      {deleteDialog && (
        <Dialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-sm">
            <DialogHeader><DialogTitle className="text-[#1A2744]">Delete Template?</DialogTitle></DialogHeader>
            <p className="text-sm text-[#7A8599]">Are you sure you want to delete <strong className="text-[#1A2744]">{deleteDialog.name}</strong>? This action cannot be undone.</p>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialog(null)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
              <Button onClick={() => deleteTemplate(deleteDialog)} className="bg-[#D45B5B] hover:bg-[#B04040] text-white rounded-[10px]">Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
