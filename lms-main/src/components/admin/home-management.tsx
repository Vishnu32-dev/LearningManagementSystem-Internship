'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Pin,
  PinOff,
  Calendar,
  Target,
  AlertTriangle,
  Copy,
  MoreVertical,
  Filter,
  X,
  Upload,
  Bell,
  Clock,
  Eye,
  Play,
  Film,
} from 'lucide-react';
import {
  recommendations,
  urgentVideos,
  type Recommendation,
  type UrgentVideo,
  type TargetSegment,
  regionOptions,
  tierOptions,
  roleOptions,
  languageOptions,
  videoAssets,
} from './data';

const recCategories = ['All', 'Product Training', 'Sales Strategy', 'Soft Skills', 'Compliance'];

// Helper: 9:16 reel videos that are ready
const reelVideos916 = videoAssets.filter((va) => va.aspectRatio === '9:16' && va.status === 'ready');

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

const defaultRecForm = {
  title: '',
  category: '',
  priority: 'Medium' as Recommendation['priority'],
  targetGroup: '',
  scheduledDate: '',
  expiry: '',
  status: 'Draft' as Recommendation['status'],
  ctaLabel: '',
  linkedContent: '',
  bannerImage: '',
  videoSourceId: '',
  targetSegment: { regions: [] as string[], tiers: [] as string[], roles: [] as string[], languages: [] as string[], experienceLevel: [] as string[] } as TargetSegment,
};

const defaultVidForm = {
  title: '',
  videoSource: '',
  urgencyLevel: 'Important' as UrgentVideo['urgencyLevel'],
  pinStatus: false,
  scheduledVisibilityStart: '',
  scheduledVisibilityEnd: '',
  status: 'Scheduled' as UrgentVideo['status'],
  acknowledgeRequired: true,
  autoDismiss: false,
  autoDismissHours: 24,
  notificationPush: true,
  targetSegment: { regions: [] as string[], tiers: [] as string[], roles: [] as string[], languages: [] as string[], experienceLevel: [] as string[] } as TargetSegment,
};

export default function HomeManagement() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('recommendations');
  const [searchRec, setSearchRec] = useState('');
  const [searchVid, setSearchVid] = useState('');
  const [recCategoryFilter, setRecCategoryFilter] = useState('All');
  const [recStatusFilter, setRecStatusFilter] = useState('All');
  const [vidStatusFilter, setVidStatusFilter] = useState('All');
  const [recData, setRecData] = useState<Recommendation[]>(recommendations);
  const [vidData, setVidData] = useState<UrgentVideo[]>(urgentVideos);
  const [recDialogOpen, setRecDialogOpen] = useState(false);
  const [vidDialogOpen, setVidDialogOpen] = useState(false);
  const [editingRec, setEditingRec] = useState<Recommendation | null>(null);
  const [editingVid, setEditingVid] = useState<UrgentVideo | null>(null);
  const [recForm, setRecForm] = useState({ ...defaultRecForm });
  const [vidForm, setVidForm] = useState({ ...defaultVidForm });

  // Reel source quick-pick dialog states
  const [recReelSourceOpen, setRecReelSourceOpen] = useState(false);
  const [vidReelSourceOpen, setVidReelSourceOpen] = useState(false);

  // Track local videoSourceId for recommendations (not in data.ts type)
  const [recVideoSourceMap, setRecVideoSourceMap] = useState<Record<number, string>>({});

  const filteredRecs = recData.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(searchRec.toLowerCase()) || r.category.toLowerCase().includes(searchRec.toLowerCase());
    const matchCat = recCategoryFilter === 'All' || r.category === recCategoryFilter;
    const matchStatus = recStatusFilter === 'All' || r.status === recStatusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const filteredVids = vidData.filter((v) => {
    const matchSearch = v.title.toLowerCase().includes(searchVid.toLowerCase());
    const matchStatus = vidStatusFilter === 'All' || v.status === vidStatusFilter;
    return matchSearch && matchStatus;
  });

  const criticalPinnedCount = vidData.filter((v) => v.urgencyLevel === 'Critical' && v.pinStatus).length;

  const openRecDialog = (rec: Recommendation | null) => {
    setEditingRec(rec);
    if (rec) {
      setRecForm({
        title: rec.title,
        category: rec.category,
        priority: rec.priority,
        targetGroup: rec.targetGroup,
        scheduledDate: rec.scheduledDate,
        expiry: rec.expiry,
        status: rec.status,
        ctaLabel: rec.ctaLabel || '',
        linkedContent: rec.linkedContent || '',
        bannerImage: rec.bannerImage || '',
        videoSourceId: recVideoSourceMap[rec.id] || '',
        targetSegment: rec.targetSegment ? { ...rec.targetSegment } : { ...defaultRecForm.targetSegment },
      });
    } else {
      setRecForm({ ...defaultRecForm, targetSegment: { ...defaultRecForm.targetSegment } });
    }
    setRecDialogOpen(true);
  };

  const openVidDialog = (vid: UrgentVideo | null) => {
    setEditingVid(vid);
    if (vid) {
      const parts = vid.scheduledVisibility.split(' to ');
      setVidForm({
        title: vid.title,
        videoSource: vid.videoSource,
        urgencyLevel: vid.urgencyLevel,
        pinStatus: vid.pinStatus,
        scheduledVisibilityStart: parts[0] || '',
        scheduledVisibilityEnd: parts[1] || '',
        status: vid.status,
        acknowledgeRequired: vid.acknowledgeRequired,
        autoDismiss: vid.autoDismiss,
        autoDismissHours: vid.autoDismissHours,
        notificationPush: vid.notificationPush,
        targetSegment: vid.targetSegment ? { ...vid.targetSegment } : { ...defaultVidForm.targetSegment },
      });
    } else {
      setVidForm({ ...defaultVidForm, targetSegment: { ...defaultVidForm.targetSegment } });
    }
    setVidDialogOpen(true);
  };

  const saveRec = () => {
    if (!recForm.title.trim()) {
      toast({ title: 'Title is required', description: 'Please enter a recommendation title.' });
      return;
    }
    if (editingRec) {
      setRecData(recData.map((r) => r.id === editingRec.id ? {
        ...r,
        title: recForm.title,
        category: recForm.category,
        priority: recForm.priority,
        targetGroup: recForm.targetGroup,
        scheduledDate: recForm.scheduledDate,
        expiry: recForm.expiry,
        status: recForm.status,
        ctaLabel: recForm.ctaLabel,
        linkedContent: recForm.linkedContent,
        bannerImage: recForm.bannerImage,
        targetSegment: recForm.targetSegment,
      } : r));
      // Update video source mapping
      if (recForm.videoSourceId) {
        setRecVideoSourceMap((prev) => ({ ...prev, [editingRec.id]: recForm.videoSourceId }));
      } else {
        setRecVideoSourceMap((prev) => {
          const next = { ...prev };
          delete next[editingRec.id];
          return next;
        });
      }
      toast({ title: 'Recommendation updated', description: `${recForm.title} has been updated.` });
    } else {
      const newId = Date.now();
      const newRec: Recommendation = {
        id: newId,
        title: recForm.title,
        category: recForm.category,
        priority: recForm.priority,
        targetGroup: recForm.targetGroup || 'All Champions',
        scheduledDate: recForm.scheduledDate,
        expiry: recForm.expiry,
        status: recForm.status,
        ctaLabel: recForm.ctaLabel,
        linkedContent: recForm.linkedContent,
        bannerImage: recForm.bannerImage,
        targetSegment: recForm.targetSegment,
      };
      setRecData([...recData, newRec]);
      // Store video source mapping
      if (recForm.videoSourceId) {
        setRecVideoSourceMap((prev) => ({ ...prev, [newId]: recForm.videoSourceId }));
      }
      toast({ title: 'Recommendation added', description: `${recForm.title} has been created.` });
    }
    setRecDialogOpen(false);
  };

  const saveVid = () => {
    if (!vidForm.title.trim()) {
      toast({ title: 'Title is required', description: 'Please enter a video title.' });
      return;
    }
    // Check critical pin conflict
    if (vidForm.urgencyLevel === 'Critical' && vidForm.pinStatus) {
      const existingCriticalPinned = vidData.filter((v) => v.urgencyLevel === 'Critical' && v.pinStatus && v.id !== (editingVid?.id ?? -1));
      if (existingCriticalPinned.length > 0) {
        toast({ title: 'Critical Pin Conflict', description: 'Only 1 video can be Critical-pinned at a time. Please unpin the existing Critical video first.', variant: 'destructive' });
        return;
      }
    }
    const visibility = vidForm.scheduledVisibilityStart && vidForm.scheduledVisibilityEnd
      ? `${vidForm.scheduledVisibilityStart} to ${vidForm.scheduledVisibilityEnd}`
      : '';
    if (editingVid) {
      setVidData(vidData.map((v) => v.id === editingVid.id ? {
        ...v,
        title: vidForm.title,
        videoSource: vidForm.videoSource,
        urgencyLevel: vidForm.urgencyLevel,
        pinStatus: vidForm.pinStatus,
        scheduledVisibility: visibility,
        status: vidForm.status,
        acknowledgeRequired: vidForm.acknowledgeRequired,
        autoDismiss: vidForm.autoDismiss,
        autoDismissHours: vidForm.autoDismiss ? vidForm.autoDismissHours : 0,
        notificationPush: vidForm.notificationPush,
        targetSegment: vidForm.targetSegment,
      } : v));
      toast({ title: 'Urgent video updated', description: `${vidForm.title} has been updated.` });
    } else {
      const newVid: UrgentVideo = {
        id: Date.now(),
        title: vidForm.title,
        videoSource: vidForm.videoSource,
        urgencyLevel: vidForm.urgencyLevel,
        pinStatus: vidForm.pinStatus,
        scheduledVisibility: visibility,
        status: vidForm.status,
        acknowledgeRequired: vidForm.acknowledgeRequired,
        autoDismiss: vidForm.autoDismiss,
        autoDismissHours: vidForm.autoDismiss ? vidForm.autoDismissHours : 0,
        notificationPush: vidForm.notificationPush,
        targetSegment: vidForm.targetSegment,
      };
      setVidData([...vidData, newVid]);
      toast({ title: 'Urgent video added', description: `${vidForm.title} has been created.` });
    }
    setVidDialogOpen(false);
  };

  const deleteRec = (id: number) => {
    setRecData(recData.filter((r) => r.id !== id));
    setRecVideoSourceMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    toast({ title: 'Recommendation deleted' });
  };

  const deleteVid = (id: number) => {
    setVidData(vidData.filter((v) => v.id !== id));
    toast({ title: 'Urgent video deleted' });
  };

  const duplicateRec = (rec: Recommendation) => {
    const dupId = Date.now();
    const dup: Recommendation = { ...rec, id: dupId, title: `${rec.title} (Copy)`, status: 'Draft' };
    setRecData([...recData, dup]);
    // Also copy video source mapping if it exists
    if (recVideoSourceMap[rec.id]) {
      setRecVideoSourceMap((prev) => ({ ...prev, [dupId]: recVideoSourceMap[rec.id] }));
    }
    toast({ title: 'Recommendation duplicated', description: `${dup.title} has been created as Draft.` });
  };

  const togglePin = (id: number) => {
    const vid = vidData.find((v) => v.id === id);
    if (vid && vid.urgencyLevel === 'Critical' && !vid.pinStatus) {
      const existingCriticalPinned = vidData.filter((v) => v.urgencyLevel === 'Critical' && v.pinStatus);
      if (existingCriticalPinned.length > 0) {
        toast({ title: 'Critical Pin Conflict', description: 'Only 1 video can be Critical-pinned at a time. Please unpin the existing Critical video first.', variant: 'destructive' });
        return;
      }
    }
    setVidData(vidData.map((v) => v.id === id ? { ...v, pinStatus: !v.pinStatus } : v));
    toast({ title: 'Pin status updated' });
  };

  const changeRecStatus = (id: number, newStatus: Recommendation['status']) => {
    setRecData(recData.map((r) => r.id === id ? { ...r, status: newStatus } : r));
    toast({ title: `Status changed to ${newStatus}` });
  };

  // Handle picking a reel from the quick dialog for recommendations
  const pickRecReelSource = (videoId: string) => {
    setRecForm({ ...defaultRecForm, videoSourceId: videoId, targetSegment: { ...defaultRecForm.targetSegment } });
    setEditingRec(null);
    setRecReelSourceOpen(false);
    setRecDialogOpen(true);
  };

  // Handle picking a reel from the quick dialog for urgent videos
  const pickVidReelSource = (videoId: string) => {
    const va = videoAssets.find((v) => `video-${v.id}` === videoId);
    setVidForm({
      ...defaultVidForm,
      videoSource: videoId,
      title: va ? va.originalName.replace(/\.mp4$/i, '').replace(/-/g, ' ') : '',
      targetSegment: { ...defaultVidForm.targetSegment },
    });
    setEditingVid(null);
    setVidReelSourceOpen(false);
    setVidDialogOpen(true);
  };

  const getPriorityBadge = (priority: string) => {
    const cls: Record<string, string> = {
      High: 'bg-[#D45B5B] text-white',
      Medium: 'bg-[#C49A2A] text-white',
      Low: 'bg-[#7A8599] text-white',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[priority] || 'bg-[#F5EFE3] text-[#7A8599]'}`}>{priority}</span>;
  };

  const getStatusBadge = (status: string) => {
    const cls: Record<string, string> = {
      Active: 'bg-[#E6F2E8] text-[#5E9A64]',
      Scheduled: 'bg-[#E1EFF6] text-[#6BA5C4]',
      Expired: 'bg-[#E8E0D4] text-[#7A8599]',
      Draft: 'bg-[#F5EFE3] text-[#7A8599]',
      Live: 'bg-[#5E9A64] text-white',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[status] || 'bg-[#F5EFE3] text-[#7A8599]'}`}>{status}</span>;
  };

  const getUrgencyBadge = (level: string) => {
    const cls: Record<string, string> = {
      Critical: 'bg-[#D45B5B] text-white',
      Important: 'bg-[#C49A2A] text-white',
      Informational: 'bg-[#6BA5C4] text-white',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[level] || 'bg-[#F5EFE3] text-[#7A8599]'}`}>{level}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Home Management</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage recommendations and urgent videos for the home page.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger value="recommendations" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
            <Target className="w-4 h-4 mr-1.5" /> Recommendations
          </TabsTrigger>
          <TabsTrigger value="urgent" className="data-[state=active]:bg-[#D45B5B] data-[state=active]:text-white rounded-[8px]">
            <AlertTriangle className="w-4 h-4 mr-1.5" /> Urgent Videos
          </TabsTrigger>
        </TabsList>

        {/* ===================== RECOMMENDATIONS TAB ===================== */}
        <TabsContent value="recommendations" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Today&apos;s Recommendations</CardTitle>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search recommendations..."
                      value={searchRec}
                      onChange={(e) => setSearchRec(e.target.value)}
                      className="pl-8 h-9 w-48 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Select value={recCategoryFilter} onValueChange={setRecCategoryFilter}>
                    <SelectTrigger className="h-9 w-36 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                      <Filter className="w-3 h-3 mr-1 text-[#7A8599]" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {recCategories.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={recStatusFilter} onValueChange={setRecStatusFilter}>
                    <SelectTrigger className="h-9 w-28 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                      <SelectItem value="Expired">Expired</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="border-[#E8E0D4] rounded-[10px] h-9 text-xs" onClick={() => setRecReelSourceOpen(true)}>
                    <Film className="w-4 h-4 mr-1" /> Reel Source
                  </Button>
                  <Button onClick={() => openRecDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Reel Preview</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Category</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Priority</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target Group</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Scheduled</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Expiry</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecs.map((rec) => {
                      const recVidSourceId = recVideoSourceMap[rec.id];
                      const hasLinkedVideo = !!recVidSourceId;
                      return (
                        <tr key={rec.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                          <td className="py-3 px-3">
                            {hasLinkedVideo ? (
                              <div className="w-9 h-16 rounded-[6px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                                <Play className="w-3 h-3 text-[#7A8599]" />
                              </div>
                            ) : (
                              <div className="w-9 h-16 rounded-[6px] bg-[#F5EFE3]/50 border border-dashed border-[#E8E0D4] flex items-center justify-center shrink-0">
                                <span className="text-[8px] text-[#7A8599]/50">—</span>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-3 font-medium text-[#1A2744] max-w-[200px] truncate">{rec.title}</td>
                          <td className="py-3 px-3 text-[#7A8599]">{rec.category}</td>
                          <td className="py-3 px-3">{getPriorityBadge(rec.priority)}</td>
                          <td className="py-3 px-3 text-[#7A8599] text-xs">{rec.targetGroup}</td>
                          <td className="py-3 px-3 text-[#7A8599] text-xs">{rec.scheduledDate}</td>
                          <td className="py-3 px-3 text-[#7A8599] text-xs">{rec.expiry}</td>
                          <td className="py-3 px-3">{getStatusBadge(rec.status)}</td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-0.5">
                              <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openRecDialog(rec)} title="Edit">
                                <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => duplicateRec(rec)} title="Duplicate">
                                <Copy className="w-3.5 h-3.5 text-[#5E9A64]" />
                              </Button>
                              {rec.status === 'Draft' && (
                                <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => changeRecStatus(rec.id, 'Scheduled')} title="Schedule">
                                  <Calendar className="w-3.5 h-3.5 text-[#6BA5C4]" />
                                </Button>
                              )}
                              {rec.status === 'Scheduled' && (
                                <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" onClick={() => changeRecStatus(rec.id, 'Active')} title="Activate">
                                  <Eye className="w-3.5 h-3.5 text-[#5E9A64]" />
                                </Button>
                              )}
                              {rec.status === 'Active' && (
                                <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#F5EFE3]" onClick={() => changeRecStatus(rec.id, 'Expired')} title="Expire">
                                  <Clock className="w-3.5 h-3.5 text-[#7A8599]" />
                                </Button>
                              )}
                              <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteRec(rec.id)} title="Delete">
                                <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredRecs.length === 0 && (
                      <tr><td colSpan={9} className="py-8 text-center text-[#7A8599]">No recommendations found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ===================== URGENT VIDEOS TAB ===================== */}
        <TabsContent value="urgent" className="mt-4">
          {/* Critical Pin Conflict Warning */}
          {criticalPinnedCount > 0 && (
            <div className="mb-3 flex items-center gap-2 bg-[#FDE8E8] border border-[#D45B5B]/30 rounded-xl px-4 py-2.5">
              <AlertTriangle className="w-4 h-4 text-[#D45B5B] shrink-0" />
              <p className="text-xs text-[#D45B5B] font-medium">{criticalPinnedCount} Critical video{criticalPinnedCount > 1 ? 's are' : ' is'} currently pinned. Only 1 video can be Critical-pinned at a time.</p>
            </div>
          )}

          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Urgent Videos</CardTitle>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search videos..."
                      value={searchVid}
                      onChange={(e) => setSearchVid(e.target.value)}
                      className="pl-8 h-9 w-48 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Select value={vidStatusFilter} onValueChange={setVidStatusFilter}>
                    <SelectTrigger className="h-9 w-28 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="Live">Live</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                      <SelectItem value="Expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="border-[#E8E0D4] rounded-[10px] h-9 text-xs" onClick={() => setVidReelSourceOpen(true)}>
                    <Film className="w-4 h-4 mr-1" /> Reel Source
                  </Button>
                  <Button onClick={() => openVidDialog(null)} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px] h-9">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Preview</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Urgency</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Pin</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Visibility</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Ack Req.</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVids.map((vid) => (
                      <tr key={vid.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3">
                          <div className="w-9 h-16 rounded-[6px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                            <Play className="w-3 h-3 text-[#7A8599]" />
                          </div>
                        </td>
                        <td className="py-3 px-3 font-medium text-[#1A2744] max-w-[220px]">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className={`w-4 h-4 shrink-0 ${vid.urgencyLevel === 'Critical' ? 'text-[#D45B5B]' : vid.urgencyLevel === 'Important' ? 'text-[#C49A2A]' : 'text-[#6BA5C4]'}`} />
                            <span className="truncate">{vid.title}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">{getUrgencyBadge(vid.urgencyLevel)}</td>
                        <td className="py-3 px-3">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => togglePin(vid.id)} title={vid.pinStatus ? 'Unpin' : 'Pin'}>
                            {vid.pinStatus ? <Pin className="w-4 h-4 text-[#C49A2A]" /> : <PinOff className="w-4 h-4 text-[#7A8599]" />}
                          </Button>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599] text-xs">
                          <Calendar className="w-3 h-3 inline mr-1" />
                          {vid.scheduledVisibility}
                        </td>
                        <td className="py-3 px-3">{getStatusBadge(vid.status)}</td>
                        <td className="py-3 px-3">
                          {vid.acknowledgeRequired ? (
                            <Badge className="bg-[#E6F2E8] text-[#5E9A64] hover:bg-[#E6F2E8] text-[9px] px-1.5 py-0 h-5 rounded-full">Yes</Badge>
                          ) : (
                            <Badge className="bg-[#F5EFE3] text-[#7A8599] hover:bg-[#F5EFE3] text-[9px] px-1.5 py-0 h-5 rounded-full">No</Badge>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-0.5">
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openVidDialog(vid)} title="Edit">
                              <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteVid(vid.id)} title="Delete">
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredVids.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599]">No urgent videos found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ===================== RECOMMENDATION DIALOG ===================== */}
      <Dialog open={recDialogOpen} onOpenChange={setRecDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editingRec ? 'Edit Recommendation' : 'Add Recommendation'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="space-y-4 py-2 pr-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Title <span className="text-[#D45B5B]">*</span></Label>
                <Input value={recForm.title} onChange={(e) => setRecForm({ ...recForm, title: e.target.value })} placeholder="Enter recommendation title" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                  <Select value={recForm.category} onValueChange={(v) => setRecForm({ ...recForm, category: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {recCategories.filter((c) => c !== 'All').map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Priority</Label>
                  <Select value={recForm.priority} onValueChange={(v: Recommendation['priority']) => setRecForm({ ...recForm, priority: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Target Segment Multi-Selects */}
              <div className="border border-[#E8E0D4] rounded-xl p-3 space-y-3 bg-white/50">
                <p className="text-xs font-semibold text-[#1A2744] uppercase tracking-wider">Target Segment</p>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Regions"
                    options={regionOptions}
                    selected={recForm.targetSegment.regions}
                    onChange={(v) => setRecForm({ ...recForm, targetSegment: { ...recForm.targetSegment, regions: v } })}
                  />
                  <MultiSelect
                    label="Tiers"
                    options={tierOptions}
                    selected={recForm.targetSegment.tiers}
                    onChange={(v) => setRecForm({ ...recForm, targetSegment: { ...recForm.targetSegment, tiers: v } })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Roles"
                    options={roleOptions}
                    selected={recForm.targetSegment.roles}
                    onChange={(v) => setRecForm({ ...recForm, targetSegment: { ...recForm.targetSegment, roles: v } })}
                  />
                  <MultiSelect
                    label="Languages"
                    options={languageOptions}
                    selected={recForm.targetSegment.languages}
                    onChange={(v) => setRecForm({ ...recForm, targetSegment: { ...recForm.targetSegment, languages: v } })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Scheduled Date</Label>
                  <Input type="datetime-local" value={recForm.scheduledDate} onChange={(e) => setRecForm({ ...recForm, scheduledDate: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Expiry Date</Label>
                  <Input type="datetime-local" value={recForm.expiry} onChange={(e) => setRecForm({ ...recForm, expiry: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">CTA Label</Label>
                  <Input value={recForm.ctaLabel} onChange={(e) => setRecForm({ ...recForm, ctaLabel: e.target.value })} placeholder="e.g. Watch Now" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Linked Content</Label>
                  <Input value={recForm.linkedContent} onChange={(e) => setRecForm({ ...recForm, linkedContent: e.target.value })} placeholder="e.g. Module name" className="bg-white border-[#E8E0D4] rounded-[10px]" />
                </div>
              </div>

              {/* Video Source (9:16 Reels only) */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Video Source <span className="text-[10px] text-[#7A8599] font-normal">(9:16 Reel)</span></Label>
                <Select value={recForm.videoSourceId} onValueChange={(v) => setRecForm({ ...recForm, videoSourceId: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select a 9:16 reel video" /></SelectTrigger>
                  <SelectContent>
                    {reelVideos916.map((va) => (
                      <SelectItem key={va.id} value={`video-${va.id}`}>{va.originalName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {recForm.videoSourceId && (
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-12 h-[84px] rounded-[8px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center border border-[#E8E0D4]">
                      <Play className="w-5 h-5 text-[#7A8599]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1A2744]">9:16 Reel Preview</p>
                      <p className="text-[10px] text-[#7A8599]">Portrait orientation</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Banner Image</Label>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" className="border-[#E8E0D4] rounded-[10px] text-xs h-9" onClick={() => toast({ title: 'File upload', description: 'Banner image upload would open file picker.' })}>
                    <Upload className="w-3.5 h-3.5 mr-1" /> Upload Image
                  </Button>
                  {recForm.bannerImage && <span className="text-xs text-[#7A8599]">{recForm.bannerImage}</span>}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                <Select value={recForm.status} onValueChange={(v: Recommendation['status']) => setRecForm({ ...recForm, status: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRecDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={saveRec} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== URGENT VIDEO DIALOG ===================== */}
      <Dialog open={vidDialogOpen} onOpenChange={setVidDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editingVid ? 'Edit Urgent Video' : 'Add Urgent Video'}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="space-y-4 py-2 pr-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Video Title <span className="text-[#D45B5B]">*</span></Label>
                <Input value={vidForm.title} onChange={(e) => setVidForm({ ...vidForm, title: e.target.value })} placeholder="Enter urgent video title" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Video Source <span className="text-[10px] text-[#7A8599] font-normal">(9:16 Reel)</span></Label>
                  <Select value={vidForm.videoSource} onValueChange={(v) => setVidForm({ ...vidForm, videoSource: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select from library" /></SelectTrigger>
                    <SelectContent>
                      {reelVideos916.map((va) => (
                        <SelectItem key={va.id} value={`video-${va.id}`}>{va.originalName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {vidForm.videoSource && (
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-12 h-[84px] rounded-[8px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center border border-[#E8E0D4]">
                        <Play className="w-5 h-5 text-[#7A8599]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#1A2744]">9:16 Reel Preview</p>
                        <p className="text-[10px] text-[#7A8599]">Portrait orientation</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[#1A2744] text-sm font-medium">Urgency Level</Label>
                  <Select value={vidForm.urgencyLevel} onValueChange={(v: UrgentVideo['urgencyLevel']) => setVidForm({ ...vidForm, urgencyLevel: v })}>
                    <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="Important">Important</SelectItem>
                      <SelectItem value="Informational">Informational</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Critical pin conflict warning */}
              {vidForm.urgencyLevel === 'Critical' && vidForm.pinStatus && (
                <div className="flex items-center gap-2 bg-[#FDE8E8] border border-[#D45B5B]/30 rounded-xl px-3 py-2">
                  <AlertTriangle className="w-4 h-4 text-[#D45B5B] shrink-0" />
                  <p className="text-xs text-[#D45B5B] font-medium">Only 1 video can be Critical-pinned at a time.</p>
                </div>
              )}

              <div className="flex items-center justify-between bg-white/50 border border-[#E8E0D4] rounded-xl p-3">
                <div>
                  <Label className="text-[#1A2744] text-sm font-medium">Pin Video</Label>
                  <p className="text-[10px] text-[#7A8599] mt-0.5">Pin this video to the top of the home screen</p>
                </div>
                <Switch checked={vidForm.pinStatus} onCheckedChange={(v) => setVidForm({ ...vidForm, pinStatus: v })} />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Scheduled Visibility</Label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-[#7A8599] text-[10px]">Start</Label>
                    <Input type="datetime-local" value={vidForm.scheduledVisibilityStart} onChange={(e) => setVidForm({ ...vidForm, scheduledVisibilityStart: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
                  </div>
                  <div>
                    <Label className="text-[#7A8599] text-[10px]">End</Label>
                    <Input type="datetime-local" value={vidForm.scheduledVisibilityEnd} onChange={(e) => setVidForm({ ...vidForm, scheduledVisibilityEnd: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center justify-between bg-white/50 border border-[#E8E0D4] rounded-xl p-3">
                  <div>
                    <Label className="text-[#1A2744] text-sm font-medium">Acknowledge Required</Label>
                    <p className="text-[10px] text-[#7A8599] mt-0.5">Champion must acknowledge viewing</p>
                  </div>
                  <Switch checked={vidForm.acknowledgeRequired} onCheckedChange={(v) => setVidForm({ ...vidForm, acknowledgeRequired: v })} />
                </div>
                <div className="flex items-center justify-between bg-white/50 border border-[#E8E0D4] rounded-xl p-3">
                  <div>
                    <Label className="text-[#1A2744] text-sm font-medium">Notification Push</Label>
                    <p className="text-[10px] text-[#7A8599] mt-0.5">Send push notification</p>
                  </div>
                  <Switch checked={vidForm.notificationPush} onCheckedChange={(v) => setVidForm({ ...vidForm, notificationPush: v })} />
                </div>
              </div>

              <div className="flex items-center justify-between bg-white/50 border border-[#E8E0D4] rounded-xl p-3">
                <div className="flex-1">
                  <Label className="text-[#1A2744] text-sm font-medium">Auto Dismiss</Label>
                  <p className="text-[10px] text-[#7A8599] mt-0.5">Automatically hide after specified hours</p>
                </div>
                <div className="flex items-center gap-3">
                  {vidForm.autoDismiss && (
                    <div className="flex items-center gap-1.5">
                      <Input type="number" value={vidForm.autoDismissHours} onChange={(e) => setVidForm({ ...vidForm, autoDismissHours: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px] w-20 h-8 text-xs text-center" min={1} />
                      <span className="text-[10px] text-[#7A8599]">hrs</span>
                    </div>
                  )}
                  <Switch checked={vidForm.autoDismiss} onCheckedChange={(v) => setVidForm({ ...vidForm, autoDismiss: v })} />
                </div>
              </div>

              {/* Target Segment */}
              <div className="border border-[#E8E0D4] rounded-xl p-3 space-y-3 bg-white/50">
                <p className="text-xs font-semibold text-[#1A2744] uppercase tracking-wider">Target Segment</p>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Regions"
                    options={regionOptions}
                    selected={vidForm.targetSegment.regions}
                    onChange={(v) => setVidForm({ ...vidForm, targetSegment: { ...vidForm.targetSegment, regions: v } })}
                  />
                  <MultiSelect
                    label="Tiers"
                    options={tierOptions}
                    selected={vidForm.targetSegment.tiers}
                    onChange={(v) => setVidForm({ ...vidForm, targetSegment: { ...vidForm.targetSegment, tiers: v } })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <MultiSelect
                    label="Roles"
                    options={roleOptions}
                    selected={vidForm.targetSegment.roles}
                    onChange={(v) => setVidForm({ ...vidForm, targetSegment: { ...vidForm.targetSegment, roles: v } })}
                  />
                  <MultiSelect
                    label="Languages"
                    options={languageOptions}
                    selected={vidForm.targetSegment.languages}
                    onChange={(v) => setVidForm({ ...vidForm, targetSegment: { ...vidForm.targetSegment, languages: v } })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                <Select value={vidForm.status} onValueChange={(v: UrgentVideo['status']) => setVidForm({ ...vidForm, status: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Live">Live</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVidDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={saveVid} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px]">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== REEL SOURCE QUICK PICK - RECOMMENDATIONS ===================== */}
      <Dialog open={recReelSourceOpen} onOpenChange={setRecReelSourceOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] flex items-center gap-2">
              <Film className="w-5 h-5 text-[#5E9A64]" /> Pick a 9:16 Reel
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
            {reelVideos916.map((va) => (
              <button
                key={va.id}
                type="button"
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-[#E8E0D4] hover:bg-[#F5EFE3] transition-colors text-left bg-white"
                onClick={() => pickRecReelSource(`video-${va.id}`)}
              >
                <div className="w-9 h-16 rounded-[6px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                  <Play className="w-3 h-3 text-[#7A8599]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A2744] truncate">{va.originalName}</p>
                  <p className="text-[10px] text-[#7A8599]">{va.duration}s · {va.language} · {va.aspectRatio}</p>
                </div>
                <Plus className="w-4 h-4 text-[#5E9A64] shrink-0" />
              </button>
            ))}
            {reelVideos916.length === 0 && (
              <p className="text-sm text-[#7A8599] text-center py-6">No 9:16 reel videos available.</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRecReelSourceOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===================== REEL SOURCE QUICK PICK - URGENT VIDEOS ===================== */}
      <Dialog open={vidReelSourceOpen} onOpenChange={setVidReelSourceOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] flex items-center gap-2">
              <Film className="w-5 h-5 text-[#D45B5B]" /> Pick a 9:16 Reel
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
            {reelVideos916.map((va) => (
              <button
                key={va.id}
                type="button"
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-[#E8E0D4] hover:bg-[#F5EFE3] transition-colors text-left bg-white"
                onClick={() => pickVidReelSource(`video-${va.id}`)}
              >
                <div className="w-9 h-16 rounded-[6px] bg-gradient-to-b from-[#1A2744]/20 to-[#1A2744]/5 flex items-center justify-center shrink-0 border border-[#E8E0D4]">
                  <Play className="w-3 h-3 text-[#7A8599]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A2744] truncate">{va.originalName}</p>
                  <p className="text-[10px] text-[#7A8599]">{va.duration}s · {va.language} · {va.aspectRatio}</p>
                </div>
                <Plus className="w-4 h-4 text-[#D45B5B] shrink-0" />
              </button>
            ))}
            {reelVideos916.length === 0 && (
              <p className="text-sm text-[#7A8599] text-center py-6">No 9:16 reel videos available.</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVidReelSourceOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
