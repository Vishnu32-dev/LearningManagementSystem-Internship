'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  Plus, Search, Edit2, Trash2, Eye, Archive, Upload, X, Tag, Globe, Link2,
  Video, FileText, Image, Volume2, ExternalLink, Film, Filter, BarChart2,
  Clock, User, RefreshCw, ChevronDown, CheckCircle, AlertCircle,
} from 'lucide-react';
import {
  assets as initialAssets, type Asset, type AssetType, type AssetStatus,
  assetCategories, languageOptions, roleOptions,
} from './data';

const typeConfig: Record<AssetType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  video:    { label: 'Video',    icon: Video,        color: '#6BA5C4', bg: '#E1EFF6' },
  reel:     { label: 'Reel',     icon: Film,         color: '#8B5FBF', bg: '#F0E8F8' },
  pdf:      { label: 'PDF',      icon: FileText,     color: '#D45B5B', bg: '#FDE8E8' },
  image:    { label: 'Image',    icon: Image,        color: '#5E9A64', bg: '#E6F2E8' },
  audio:    { label: 'Audio',    icon: Volume2,      color: '#C49A2A', bg: '#FFF6DC' },
  external: { label: 'External', icon: ExternalLink, color: '#7A8599', bg: '#F5EFE3' },
};

const statusBadge: Record<AssetStatus, string> = {
  Draft:     'bg-[#F5EFE3] text-[#7A8599]',
  Review:    'bg-[#E1EFF6] text-[#6BA5C4]',
  Published: 'bg-[#E6F2E8] text-[#5E9A64]',
  Archived:  'bg-[#E8E0D4] text-[#7A8599]',
};

function formatDuration(seconds?: number) {
  if (!seconds) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const allTypes: (AssetType | 'all')[] = ['all', 'video', 'reel', 'pdf', 'image', 'audio', 'external'];

const defaultForm = {
  type: 'video' as AssetType,
  title: '',
  url: '',
  description: '',
  category: '',
  language: [] as string[],
  roleMapping: [] as string[],
  tags: '',
  status: 'Draft' as AssetStatus,
  fileSize: '',
  duration: '' as string | number,
};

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

export default function AssetLibrary() {
  const { toast } = useToast();
  const [data, setData] = useState<Asset[]>(initialAssets);
  const [typeFilter, setTypeFilter] = useState<AssetType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState<Asset | null>(null);
  const [viewing, setViewing] = useState<Asset | null>(null);
  const [form, setForm] = useState({ ...defaultForm });

  const typeCounts = allTypes.reduce((acc, t) => {
    acc[t] = t === 'all' ? data.length : data.filter(a => a.type === t).length;
    return acc;
  }, {} as Record<string, number>);

  const filtered = data.filter(a => {
    const matchType = typeFilter === 'all' || a.type === typeFilter;
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.includes(search.toLowerCase()));
    return matchType && matchStatus && matchSearch;
  });

  const openNew = () => {
    setEditing(null);
    setForm({ ...defaultForm });
    setDialogOpen(true);
  };

  const openEdit = (asset: Asset) => {
    setEditing(asset);
    setForm({
      type: asset.type,
      title: asset.title,
      url: asset.url,
      description: asset.description,
      category: asset.category,
      language: [...asset.language],
      roleMapping: [...asset.roleMapping],
      tags: asset.tags.join(', '),
      status: asset.status,
      fileSize: asset.fileSize || '',
      duration: asset.duration ?? '',
    });
    setDialogOpen(true);
  };

  const save = () => {
    if (!form.title.trim()) { toast({ title: 'Title is required' }); return; }
    const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    if (editing) {
      setData(data.map(a => a.id === editing.id ? {
        ...a, type: form.type, title: form.title, url: form.url,
        description: form.description, category: form.category,
        language: form.language, roleMapping: form.roleMapping,
        tags, status: form.status,
        fileSize: form.fileSize || undefined,
        duration: form.duration ? Number(form.duration) : undefined,
        updatedAt: new Date().toISOString().split('T')[0],
        version: a.version + 1,
      } : a));
      toast({ title: 'Asset updated', description: `${form.title} has been updated.` });
    } else {
      const newAsset: Asset = {
        id: `a-${Date.now()}`,
        type: form.type, title: form.title, url: form.url,
        thumbnailUrl: '', description: form.description,
        category: form.category, language: form.language,
        roleMapping: form.roleMapping, tags, status: form.status,
        fileSize: form.fileSize || undefined,
        duration: form.duration ? Number(form.duration) : undefined,
        version: 1, usageCount: 0, uploadedBy: 'Admin',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        metadata: {},
      };
      setData([newAsset, ...data]);
      toast({ title: 'Asset created', description: `${form.title} added to library.` });
    }
    setDialogOpen(false);
  };

  const changeStatus = (id: string, status: AssetStatus) => {
    setData(data.map(a => a.id === id ? { ...a, status } : a));
    toast({ title: `Status changed to ${status}` });
  };

  const deleteAsset = (asset: Asset) => {
    if (asset.usageCount > 0) {
      toast({ title: 'Cannot delete', description: `This asset is used in ${asset.usageCount} place(s).` });
      return;
    }
    setData(data.filter(a => a.id !== asset.id));
    toast({ title: 'Asset deleted' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Asset Library</h2>
          <p className="text-sm text-[#7A8599] mt-1">Centralized repository for all learning assets — videos, reels, PDFs, images, audio, and external links.</p>
        </div>
        <Button onClick={openNew} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
          <Plus className="w-4 h-4 mr-1.5" /> Add Asset
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {allTypes.slice(1).map(t => {
          const cfg = typeConfig[t as AssetType];
          const Icon = cfg.icon;
          return (
            <div key={t} className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-xl p-3 text-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg mx-auto mb-1.5" style={{ background: cfg.bg }}>
                <Icon className="w-4 h-4" style={{ color: cfg.color }} />
              </div>
              <p className="text-lg font-bold text-[#1A2744]">{typeCounts[t]}</p>
              <p className="text-[10px] text-[#7A8599]">{cfg.label}s</p>
            </div>
          );
        })}
      </div>

      {/* Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {allTypes.map(t => {
          const isActive = typeFilter === t;
          const cfg = t !== 'all' ? typeConfig[t as AssetType] : null;
          const Icon = cfg?.icon;
          return (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                isActive ? 'bg-[#1A2744] text-white' : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              {t === 'all' ? 'All' : typeConfig[t as AssetType].label}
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
          <Input placeholder="Search assets by title or tag..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {['All', 'Draft', 'Review', 'Published', 'Archived'].map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-[#7A8599]">{filtered.length} asset{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Asset Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Asset</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Type</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Category</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Languages</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Size / Duration</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Version</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Usage</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-right py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(asset => {
                  const cfg = typeConfig[asset.type];
                  const Icon = cfg.icon;
                  return (
                    <tr key={asset.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: cfg.bg }}>
                            <Icon className="w-4.5 h-4.5" style={{ color: cfg.color }} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-[#1A2744] truncate max-w-[180px] text-sm">{asset.title}</p>
                            <div className="flex flex-wrap gap-1 mt-0.5">
                              {asset.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="inline-flex items-center gap-0.5 bg-[#F5EFE3] text-[#7A8599] text-[9px] px-1.5 py-0.5 rounded-full">
                                  <Tag className="w-2 h-2" />{tag}
                                </span>
                              ))}
                              {asset.tags.length > 3 && <span className="text-[9px] text-[#7A8599]">+{asset.tags.length - 3}</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: cfg.bg, color: cfg.color }}>
                          <Icon className="w-3 h-3" />{cfg.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#7A8599]">{asset.category || '—'}</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-0.5">
                          {asset.language.slice(0, 2).map(l => (
                            <span key={l} className="inline-flex items-center gap-0.5 bg-[#E1EFF6] text-[#6BA5C4] text-[9px] px-1.5 py-0.5 rounded-full">
                              <Globe className="w-2 h-2" />{l}
                            </span>
                          ))}
                          {asset.language.length > 2 && <span className="text-[9px] text-[#7A8599]">+{asset.language.length - 2}</span>}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#7A8599]">
                        <div>
                          {asset.fileSize && <p>{asset.fileSize}</p>}
                          {asset.duration && <p className="flex items-center gap-0.5"><Clock className="w-3 h-3" />{formatDuration(asset.duration)}</p>}
                          {!asset.fileSize && !asset.duration && <span>—</span>}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center justify-center bg-[#F5EFE3] text-[#7A8599] text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded-full">v{asset.version}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold ${asset.usageCount > 0 ? 'text-[#5E9A64]' : 'text-[#7A8599]'}`}>
                          <BarChart2 className="w-3 h-3" />{asset.usageCount}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge[asset.status]}`}>
                          {asset.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-0.5">
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="View Details"
                            onClick={() => { setViewing(asset); setDetailOpen(true); }}>
                            <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Edit" onClick={() => openEdit(asset)}>
                            <Edit2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                          </Button>
                          {asset.status === 'Draft' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="Submit for Review"
                              onClick={() => changeStatus(asset.id, 'Review')}>
                              <CheckCircle className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                          )}
                          {asset.status === 'Review' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Publish"
                              onClick={() => changeStatus(asset.id, 'Published')}>
                              <CheckCircle className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          {asset.status === 'Published' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#F5EFE3]" title="Archive"
                              onClick={() => changeStatus(asset.id, 'Archived')}>
                              <Archive className="w-3.5 h-3.5 text-[#7A8599]" />
                            </Button>
                          )}
                          {asset.status === 'Archived' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Restore"
                              onClick={() => changeStatus(asset.id, 'Draft')}>
                              <RefreshCw className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" title="Delete"
                            onClick={() => deleteAsset(asset)}>
                            <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={9} className="py-10 text-center text-[#7A8599] text-sm">No assets found.</td></tr>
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
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Asset' : 'Add New Asset'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="space-y-4 py-2 pr-3">
              {/* Type Selection */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Asset Type</Label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(typeConfig).map(([t, cfg]) => {
                    const Icon = cfg.icon;
                    return (
                      <button key={t} type="button" onClick={() => setForm({ ...form, type: t as AssetType })}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-medium border transition-colors ${
                          form.type === t ? 'border-[#5E9A64] bg-[#E6F2E8] text-[#5E9A64]' : 'border-[#E8E0D4] bg-white text-[#7A8599] hover:bg-[#F5EFE3]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />{cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Title <span className="text-[#D45B5B]">*</span></Label>
                  <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                    placeholder="Asset title..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">URL / Path</Label>
                  <Input value={form.url} onChange={e => setForm({ ...form, url: e.target.value })}
                    placeholder="https://... or /path/to/file" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                  <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {assetCategories.filter(c => c !== 'All').map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                  <Select value={form.status} onValueChange={v => setForm({ ...form, status: v as AssetStatus })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['Draft', 'Review', 'Published', 'Archived'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
                <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of this asset..." className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[70px]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">File Size</Label>
                  <Input value={form.fileSize} onChange={e => setForm({ ...form, fileSize: e.target.value })}
                    placeholder="e.g. 24.5 MB" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                {(form.type === 'video' || form.type === 'reel' || form.type === 'audio') && (
                  <div className="space-y-1.5">
                    <Label className="text-[#1A2744] text-sm font-medium">Duration (seconds)</Label>
                    <Input type="number" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })}
                      placeholder="e.g. 272" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Tags (comma-separated)</Label>
                <Input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                  placeholder="mattress, basics, ortho" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>

              <MultiChip label="Languages" options={languageOptions} selected={form.language}
                onChange={v => setForm({ ...form, language: v })} />
              <MultiChip label="Role Mapping" options={roleOptions} selected={form.roleMapping}
                onChange={v => setForm({ ...form, roleMapping: v })} />

              {/* Upload hint */}
              <div className="border-2 border-dashed border-[#E8E0D4] rounded-xl p-4 text-center">
                <Upload className="w-6 h-6 text-[#7A8599] mx-auto mb-1" />
                <p className="text-xs text-[#7A8599]">Upload file (simulated — use URL field for now)</p>
                <Button type="button" variant="outline" size="sm" className="mt-2 text-xs border-[#E8E0D4] rounded-[10px]"
                  onClick={() => toast({ title: 'Upload', description: 'File upload would open native picker.' })}>
                  Browse Files
                </Button>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Asset</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Detail Dialog */}
      {viewing && (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-[#1A2744] flex items-center gap-2">
                {(() => { const cfg = typeConfig[viewing.type]; const Icon = cfg.icon; return <Icon className="w-5 h-5" style={{ color: cfg.color }} />; })()}
                {viewing.title}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['Type', typeConfig[viewing.type].label],
                  ['Status', viewing.status],
                  ['Version', `v${viewing.version}`],
                  ['Usage Count', `${viewing.usageCount} use${viewing.usageCount !== 1 ? 's' : ''}`],
                  ['Category', viewing.category || '—'],
                  ['File Size', viewing.fileSize || '—'],
                  ['Duration', formatDuration(viewing.duration)],
                  ['Uploaded By', viewing.uploadedBy],
                  ['Created', viewing.createdAt],
                  ['Updated', viewing.updatedAt],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#F5EFE3] rounded-xl p-2.5">
                    <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">{k}</p>
                    <p className="text-sm font-semibold text-[#1A2744] mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
              {viewing.description && (
                <div className="bg-[#F5EFE3] rounded-xl p-3">
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide mb-1">Description</p>
                  <p className="text-sm text-[#1A2744]">{viewing.description}</p>
                </div>
              )}
              <div className="bg-[#F5EFE3] rounded-xl p-3">
                <p className="text-[10px] text-[#7A8599] uppercase tracking-wide mb-1.5">URL</p>
                <p className="text-xs text-[#6BA5C4] break-all font-mono">{viewing.url || '—'}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {viewing.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-0.5 bg-[#E6F2E8] text-[#5E9A64] text-xs px-2 py-0.5 rounded-full">
                    <Tag className="w-3 h-3" />{tag}
                  </span>
                ))}
              </div>
              {Object.keys(viewing.metadata).length > 0 && (
                <div className="bg-[#F5EFE3] rounded-xl p-3">
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide mb-1.5">Technical Metadata</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(viewing.metadata).map(([k, v]) => (
                      <div key={k}><span className="text-[10px] text-[#7A8599]">{k}: </span><span className="text-[10px] font-semibold text-[#1A2744]">{v}</span></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDetailOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Close</Button>
              <Button onClick={() => { setDetailOpen(false); openEdit(viewing); }} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Edit Asset</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
