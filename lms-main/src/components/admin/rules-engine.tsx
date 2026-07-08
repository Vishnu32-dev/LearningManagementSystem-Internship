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
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import {
  Plus, Search, Edit2, Trash2, Video, CheckSquare, FileText, Clock,
  Award, Zap, BookOpen, X, ToggleLeft, Activity, Target, AlignLeft,
  Info, Eye,
} from 'lucide-react';
import {
  completionRules as initialRules, type CompletionRule, type RuleEntityType,
  type RuleCondition, type RuleConditionType,
  cmsModules, sections, learningPaths,
} from './data';

const conditionTypeConfig: Record<RuleConditionType, { label: string; icon: React.ElementType; color: string; hasPercent: boolean; hasMinutes: boolean; isBoolean: boolean }> = {
  watch_percent:      { label: 'Video Watch %',         icon: Video,        color: '#6BA5C4', hasPercent: true,  hasMinutes: false, isBoolean: false },
  quiz_pass:          { label: 'Quiz Pass Score %',     icon: CheckSquare,  color: '#5E9A64', hasPercent: true,  hasMinutes: false, isBoolean: false },
  pdf_viewed:         { label: 'PDF Viewed',            icon: FileText,     color: '#D45B5B', hasPercent: false, hasMinutes: false, isBoolean: true },
  mandatory_complete: { label: 'Mandatory Items Done',  icon: CheckSquare,  color: '#C49A2A', hasPercent: false, hasMinutes: false, isBoolean: true },
  min_time:           { label: 'Minimum Time Spent',    icon: Clock,        color: '#7A6A99', hasPercent: false, hasMinutes: true,  isBoolean: false },
};

const xpTriggerLabels: Record<string, string> = {
  on_completion: 'On Completion',
  on_pass:       'On Pass/Complete all conditions',
  partial:       'Partial — per condition met',
};

const entityTypeLabels: Record<RuleEntityType, string> = {
  module:    'Module',
  section:   'Section',
  path:      'Learning Path',
  component: 'Component',
};

function generateNlSummary(conditions: RuleCondition[], conditionLogic: 'all' | 'any', xpTrigger: string, certificateTrigger: boolean): string {
  if (conditions.length === 0) return 'No conditions configured.';
  const parts = conditions.map(c => {
    const cfg = conditionTypeConfig[c.type];
    if (cfg.isBoolean) return cfg.label + ' = Yes';
    if (cfg.hasPercent) return `${cfg.label} ≥ ${c.value}%`;
    if (cfg.hasMinutes) return `${cfg.label} ≥ ${c.value} min`;
    return cfg.label;
  });
  const logic = conditionLogic === 'all' ? ' AND ' : ' OR ';
  const partStr = parts.join(logic);
  const xpStr = xpTrigger === 'partial' ? 'partial XP awarded per condition met' : `${xpTriggerLabels[xpTrigger]}`;
  const certStr = certificateTrigger ? ' Certificate is issued on completion.' : '';
  return `${partStr}. ${xpStr}.${certStr}`;
}

function newCondition(type: RuleConditionType): RuleCondition {
  const cfg = conditionTypeConfig[type];
  return {
    id: `rc-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    type,
    label: cfg.label,
    value: cfg.hasPercent ? 70 : cfg.hasMinutes ? 30 : 1,
    operator: 'all',
  };
}

const allEntities = [
  ...cmsModules.map(m => ({ id: m.id, name: m.name, type: 'module' as RuleEntityType })),
  ...sections.map(s => ({ id: s.id, name: s.name, type: 'section' as RuleEntityType })),
  ...learningPaths.map(p => ({ id: p.id, name: p.name, type: 'path' as RuleEntityType })),
];

const defaultForm = {
  name: '',
  entityType: 'module' as RuleEntityType,
  entityId: '',
  entityName: '',
  conditionLogic: 'all' as 'all' | 'any',
  xpTrigger: 'on_pass' as CompletionRule['xpTrigger'],
  certificateTrigger: false,
  active: true,
};

export default function RulesEngine() {
  const { toast } = useToast();
  const [rules, setRules] = useState<CompletionRule[]>(initialRules);
  const [search, setSearch] = useState('');
  const [entityFilter, setEntityFilter] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<CompletionRule | null>(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [conditions, setConditions] = useState<RuleCondition[]>([]);

  const filtered = rules.filter(r => {
    const matchEntity = entityFilter === 'All' || r.entityType === entityFilter;
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.entityName.toLowerCase().includes(search.toLowerCase());
    return matchEntity && matchSearch;
  });

  const nlSummary = generateNlSummary(conditions, form.conditionLogic, form.xpTrigger, form.certificateTrigger);

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setConditions([]);
    setDialogOpen(true);
  };

  const openEdit = (rule: CompletionRule) => {
    setEditing(rule);
    setForm({
      name: rule.name,
      entityType: rule.entityType,
      entityId: rule.entityId,
      entityName: rule.entityName,
      conditionLogic: rule.conditionLogic,
      xpTrigger: rule.xpTrigger,
      certificateTrigger: rule.certificateTrigger,
      active: rule.active,
    });
    setConditions(rule.conditions.map(c => ({ ...c })));
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) { toast({ title: 'Rule name is required' }); return; }
    if (!form.entityId) { toast({ title: 'Please select an entity' }); return; }
    if (conditions.length === 0) { toast({ title: 'Add at least one condition' }); return; }
    const now = new Date().toISOString().split('T')[0];
    const nl = generateNlSummary(conditions, form.conditionLogic, form.xpTrigger, form.certificateTrigger);
    if (editing) {
      setRules(rules.map(r => r.id === editing.id ? {
        ...r, name: form.name, entityType: form.entityType, entityId: form.entityId,
        entityName: form.entityName, conditions,
        conditionLogic: form.conditionLogic, xpTrigger: form.xpTrigger,
        certificateTrigger: form.certificateTrigger, active: form.active,
        naturalLanguageSummary: nl, updatedAt: now,
      } : r));
      toast({ title: 'Rule updated' });
    } else {
      const newRule: CompletionRule = {
        id: `rule-${Date.now()}`,
        name: form.name, entityType: form.entityType, entityId: form.entityId,
        entityName: form.entityName, conditions,
        conditionLogic: form.conditionLogic, xpTrigger: form.xpTrigger,
        certificateTrigger: form.certificateTrigger, active: form.active,
        naturalLanguageSummary: nl,
        createdAt: now, updatedAt: now, createdBy: 'Admin',
      };
      setRules([...rules, newRule]);
      toast({ title: 'Rule created' });
    }
    setDialogOpen(false);
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
    toast({ title: 'Rule deleted' });
  };

  const toggleActive = (id: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, active: !r.active } : r));
    const rule = rules.find(r => r.id === id);
    toast({ title: rule?.active ? 'Rule deactivated' : 'Rule activated' });
  };

  const addCondition = (type: RuleConditionType) => {
    setConditions([...conditions, newCondition(type)]);
  };

  const removeCondition = (id: string) => {
    setConditions(conditions.filter(c => c.id !== id));
  };

  const updateConditionValue = (id: string, value: number) => {
    setConditions(conditions.map(c => c.id === id ? { ...c, value } : c));
  };

  const entitiesForType = allEntities.filter(e => e.type === form.entityType);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Rules Engine</h2>
          <p className="text-sm text-[#7A8599] mt-1">Configure completion conditions for modules, sections, and paths. Control XP triggers and certificate awards.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> New Rule
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
          <Input placeholder="Search rules..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={entityFilter} onValueChange={setEntityFilter}>
          <SelectTrigger className="h-9 w-40 bg-white border-[#E8E0D4] rounded-[10px] text-sm"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Entities</SelectItem>
            {Object.entries(entityTypeLabels).map(([k, v]) => (
              <SelectItem key={k} value={k}>{v}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} rule{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {filtered.map(rule => (
          <Card key={rule.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                {/* Status indicator */}
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${rule.active ? 'bg-[#5E9A64]' : 'bg-[#C8BDAE]'}`} />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#7A8599] bg-[#F5EFE3] px-2 py-0.5 rounded-full">
                      {entityTypeLabels[rule.entityType]}
                    </span>
                    <span className="text-xs font-medium text-[#1A2744] truncate max-w-[200px]">{rule.entityName}</span>
                    {rule.certificateTrigger && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#FFF6DC] text-[#C49A2A] px-2 py-0.5 rounded-full">
                        <Award className="w-3 h-3" />Certificate
                      </span>
                    )}
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      rule.xpTrigger === 'partial' ? 'bg-[#F0E8F8] text-[#8B5FBF]' : 'bg-[#E6F2E8] text-[#5E9A64]'
                    }`}>
                      <Zap className="w-2.5 h-2.5 inline mr-0.5" />{xpTriggerLabels[rule.xpTrigger]}
                    </span>
                  </div>

                  <h3 className="font-semibold text-[#1A2744] mb-2">{rule.name}</h3>

                  {/* Conditions */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {rule.conditions.map((c, i) => {
                      const cfg = conditionTypeConfig[c.type];
                      const Icon = cfg.icon;
                      return (
                        <React.Fragment key={c.id}>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold"
                            style={{ background: `${cfg.color}18`, color: cfg.color }}>
                            <Icon className="w-3 h-3" />
                            {cfg.label}
                            {!cfg.isBoolean && (
                              cfg.hasMinutes ? ` ≥ ${c.value}m` : ` ≥ ${c.value}%`
                            )}
                          </span>
                          {i < rule.conditions.length - 1 && (
                            <span className="self-center text-[10px] font-bold text-[#7A8599]">{rule.conditionLogic.toUpperCase()}</span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Natural language summary */}
                  <p className="text-xs text-[#7A8599] bg-[#F5EFE3] rounded-[10px] px-3 py-2 italic">
                    "{rule.naturalLanguageSummary}"
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Switch checked={rule.active} onCheckedChange={() => toggleActive(rule.id)} />
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => openEdit(rule)}>
                      <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteRule(rule.id)}>
                      <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[#7A8599]">No rules found.</div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Rule' : 'Create Completion Rule'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[80vh]">
            <div className="space-y-5 py-2 pr-3">
              {/* Rule Name */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Rule Name <span className="text-[#D45B5B]">*</span></Label>
                <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ortho Specialist Completion Rule" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>

              {/* Entity Picker */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Entity Type</Label>
                  <Select value={form.entityType} onValueChange={v => setForm({ ...form, entityType: v as RuleEntityType, entityId: '', entityName: '' })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(entityTypeLabels).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Applies To <span className="text-[#D45B5B]">*</span></Label>
                  <Select value={form.entityId} onValueChange={v => {
                    const ent = allEntities.find(e => e.id === v);
                    setForm({ ...form, entityId: v, entityName: ent?.name ?? '' });
                  }}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {entitiesForType.map(e => (
                        <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Condition Logic */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Condition Logic</Label>
                <div className="flex gap-3">
                  {(['all', 'any'] as const).map(logic => (
                    <button key={logic} type="button" onClick={() => setForm({ ...form, conditionLogic: logic })}
                      className={`flex-1 py-2 rounded-[10px] text-sm font-medium border transition-colors ${
                        form.conditionLogic === logic ? 'border-[#5E9A64] bg-[#E6F2E8] text-[#5E9A64]' : 'border-[#E8E0D4] bg-white text-[#7A8599]'
                      }`}>
                      {logic === 'all' ? 'ALL conditions must pass' : 'ANY condition passing is enough'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditions Builder */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-[#1A2744] text-sm font-medium">Conditions ({conditions.length})</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.entries(conditionTypeConfig) as [RuleConditionType, typeof conditionTypeConfig[RuleConditionType]][]).map(([type, cfg]) => {
                      const Icon = cfg.icon;
                      return (
                        <button key={type} type="button" onClick={() => addCondition(type)}
                          className="flex items-center gap-1 px-2 py-1 rounded-[8px] text-[10px] font-medium transition-colors hover:opacity-80"
                          style={{ background: `${cfg.color}18`, color: cfg.color }}>
                          <Icon className="w-3 h-3" />{cfg.label.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {conditions.length === 0 ? (
                  <div className="text-center py-6 border border-dashed border-[#E8E0D4] rounded-xl text-xs text-[#7A8599]">
                    Click a condition type above to add
                  </div>
                ) : (
                  <div className="space-y-3">
                    {conditions.map((cond, i) => {
                      const cfg = conditionTypeConfig[cond.type];
                      const Icon = cfg.icon;
                      return (
                        <div key={cond.id} className="bg-white border border-[#E8E0D4] rounded-xl p-3 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {i > 0 && (
                                <span className="text-[10px] font-bold text-[#7A8599] uppercase">{form.conditionLogic}</span>
                              )}
                              <div className="w-7 h-7 rounded-[6px] flex items-center justify-center" style={{ background: `${cfg.color}18` }}>
                                <Icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
                              </div>
                              <span className="text-sm font-medium text-[#1A2744]">{cfg.label}</span>
                            </div>
                            <button onClick={() => removeCondition(cond.id)} className="text-[#D45B5B] hover:opacity-70">
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          {cfg.isBoolean && (
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-[#5E9A64] flex items-center justify-center">
                                <span className="text-white text-[10px]">✓</span>
                              </div>
                              <span className="text-xs text-[#7A8599]">Must be completed</span>
                            </div>
                          )}

                          {cfg.hasPercent && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-[#7A8599]">Required: {cond.value}%</span>
                                <span className="font-semibold text-[#1A2744]">{cond.value}%</span>
                              </div>
                              <Slider
                                value={[cond.value]}
                                min={0} max={100} step={5}
                                onValueChange={([v]) => updateConditionValue(cond.id, v)}
                                className="w-full"
                              />
                              <div className="flex justify-between text-[9px] text-[#C8BDAE]">
                                <span>0%</span><span>50%</span><span>100%</span>
                              </div>
                            </div>
                          )}

                          {cfg.hasMinutes && (
                            <div className="flex items-center gap-3">
                              <Label className="text-xs text-[#7A8599] shrink-0">Min minutes:</Label>
                              <Input type="number" min={1} value={cond.value}
                                onChange={e => updateConditionValue(cond.id, parseInt(e.target.value))}
                                className="w-24 h-7 text-sm bg-white border-[#E8E0D4] rounded-[8px]" />
                              <span className="text-xs text-[#7A8599]">minutes spent</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* XP / Certificate */}
              <div className="bg-[#F5EFE3] rounded-xl p-4 space-y-4">
                <p className="text-sm font-semibold text-[#1A2744]">Trigger Settings</p>
                <div className="space-y-1.5">
                  <Label className="text-sm text-[#1A2744]">XP Trigger</Label>
                  <div className="space-y-1.5">
                    {(Object.entries(xpTriggerLabels) as [string, string][]).map(([k, v]) => (
                      <button key={k} type="button" onClick={() => setForm({ ...form, xpTrigger: k as CompletionRule['xpTrigger'] })}
                        className={`w-full text-left flex items-center gap-2 p-2 rounded-[10px] text-xs font-medium border transition-colors ${
                          form.xpTrigger === k ? 'border-[#5E9A64] bg-[#E6F2E8] text-[#5E9A64]' : 'border-[#E8E0D4] bg-white text-[#7A8599]'
                        }`}>
                        <Zap className="w-3.5 h-3.5" />{v}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm text-[#1A2744]">Issue Certificate</Label>
                    <p className="text-[10px] text-[#7A8599]">Champion earns a certificate on rule pass</p>
                  </div>
                  <Switch checked={form.certificateTrigger} onCheckedChange={v => setForm({ ...form, certificateTrigger: v })} />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm text-[#1A2744]">Rule Active</Label>
                  <Switch checked={form.active} onCheckedChange={v => setForm({ ...form, active: v })} />
                </div>
              </div>

              {/* NL Preview */}
              {conditions.length > 0 && (
                <div className="bg-[#E6F2E8] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-[#5E9A64]" />
                    <p className="text-xs font-semibold text-[#5E9A64]">Rule Summary Preview</p>
                  </div>
                  <p className="text-sm text-[#1A2744] italic">"{nlSummary}"</p>
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Rule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
