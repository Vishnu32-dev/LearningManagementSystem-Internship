'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import {
  Upload,
  Search,
  Play,
  Trash2,
  Eye,
  RefreshCw,
  Video,
  HardDrive,
  AlertCircle,
  CheckCircle2,
  Clock,
  Tag,
  X,
  Archive,
  FileVideo,
  ChevronDown,
  Film,
} from 'lucide-react';
import { videoAssets, type VideoAsset } from './data';

const statusBadgeClass: Record<string, string> = {
  ready: 'bg-[#E6F2E8] text-[#5E9A64]',
  processing: 'bg-[#FFF6DC] text-[#C49A2A]',
  uploading: 'bg-[#E1EFF6] text-[#6BA5C4]',
  error: 'bg-[#FDE8E8] text-[#D45B5B]',
};

function formatDuration(seconds: number): string {
  if (seconds === 0) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m} min ${s} sec`;
}

function formatFileSize(mb: number): string {
  if (mb >= 1000) return `${(mb / 1000).toFixed(1)} GB`;
  return `${mb.toFixed(1)} MB`;
}

export default function VideoLibrary() {
  const { toast } = useToast();
  const [data, setData] = useState<VideoAsset[]>(videoAssets);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ratioFilter, setRatioFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Recent');
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [detailVideo, setDetailVideo] = useState<VideoAsset | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<VideoAsset | null>(null);
  const [bulkDialogOpen, setBulkDialogOpen] = useState(false);
  const [bulkAction, setBulkAction] = useState<'archive' | 'tag' | 'delete'>('archive');

  // Upload simulation state
  const [uploadPhase, setUploadPhase] = useState<'idle' | 'uploading' | 'processing' | 'ready'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFileName, setUploadFileName] = useState('');

  const stats = {
    total: data.length,
    ready: data.filter((v) => v.status === 'ready').length,
    processing: data.filter((v) => v.status === 'processing' || v.status === 'uploading').length,
    error: data.filter((v) => v.status === 'error').length,
  };

  const filtered = data
    .filter((v) => {
      const matchSearch =
        v.originalName.toLowerCase().includes(search.toLowerCase()) ||
        v.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchStatus = statusFilter === 'All' || v.status === statusFilter.toLowerCase();
      const matchRatio = ratioFilter === 'All' || v.aspectRatio === ratioFilter;
      return matchSearch && matchStatus && matchRatio;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'Duration':
          return b.duration - a.duration;
        case 'Size':
          return b.fileSizeMb - a.fileSizeMb;
        case 'Most Used':
          return b.usageCount - a.usageCount;
        default:
          return b.id - a.id;
      }
    });

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((v) => v.id)));
    }
  };

  const openUploadDialog = () => {
    setUploadPhase('idle');
    setUploadProgress(0);
    setUploadFileName('');
    setUploadDialogOpen(true);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadFileName(file.name);
    setUploadPhase('uploading');
    setUploadProgress(0);
  };

  // Simulate upload progress
  useEffect(() => {
    if (uploadPhase !== 'uploading') return;
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadPhase('processing');
          return 100;
        }
        return prev + 5;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [uploadPhase]);

  // Simulate processing
  useEffect(() => {
    if (uploadPhase !== 'processing') return;
    const timer = setTimeout(() => {
      setUploadPhase('ready');
    }, 3000);
    return () => clearTimeout(timer);
  }, [uploadPhase]);

  const confirmUpload = useCallback(() => {
    if (uploadPhase !== 'ready' || !uploadFileName) return;
    const newVideo: VideoAsset = {
      id: Date.now(),
      originalName: uploadFileName,
      storagePath: `/videos/${uploadFileName}`,
      cdnUrl: `https://cdn.sleepwell.com/videos/${uploadFileName}`,
      duration: Math.floor(Math.random() * 600) + 60,
      resolution: '1920x1080',
      aspectRatio: '16:9' as const,
      codec: 'H.264',
      fileSizeMb: Math.floor(Math.random() * 150) + 20,
      thumbnailUrl: '',
      language: 'Hindi',
      uploadedAt: new Date().toLocaleString(),
      processedAt: new Date().toLocaleString(),
      status: 'ready',
      tags: ['new-upload'],
      usageCount: 0,
      fps: 30,
      audioChannels: 2,
      uploadedBy: 'Super Admin',
      source: 'upload' as const,
    };
    setData((prev) => [...prev, newVideo]);
    setUploadDialogOpen(false);
    toast({ title: 'Video uploaded', description: `${uploadFileName} is ready.` });
  }, [uploadPhase, uploadFileName, toast]);

  const openDetails = (video: VideoAsset) => {
    setDetailVideo(video);
    setDetailsDialogOpen(true);
  };

  const openDeleteDialog = (video: VideoAsset) => {
    setDeleteTarget(video);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.usageCount > 0) {
      toast({
        title: 'Cannot delete',
        description: `Used by ${deleteTarget.usageCount} modules/reels. Remove references first.`,
        variant: 'destructive',
      });
      setDeleteDialogOpen(false);
      return;
    }
    setData((prev) => prev.filter((v) => v.id !== deleteTarget.id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id);
      return next;
    });
    setDeleteDialogOpen(false);
    toast({ title: 'Video deleted', description: deleteTarget.originalName });
  };

  const handleBulkAction = () => {
    if (selected.size === 0) return;
    if (bulkAction === 'delete') {
      const inUse = data.filter((v) => selected.has(v.id) && v.usageCount > 0);
      if (inUse.length > 0) {
        toast({
          title: 'Cannot delete some videos',
          description: `${inUse.length} video(s) are in use and cannot be deleted.`,
          variant: 'destructive',
        });
        setBulkDialogOpen(false);
        return;
      }
      setData((prev) => prev.filter((v) => !selected.has(v.id)));
      toast({ title: `Deleted ${selected.size} video(s)` });
    } else if (bulkAction === 'archive') {
      toast({ title: `Archived ${selected.size} video(s)` });
    } else if (bulkAction === 'tag') {
      toast({ title: `Tagged ${selected.size} video(s)` });
    }
    setSelected(new Set());
    setBulkDialogOpen(false);
  };

  const statCards = [
    { label: 'Total Videos', value: stats.total, icon: Video, color: 'text-[#1A2744]', bg: 'bg-[#F5EFE3]' },
    { label: 'Ready', value: stats.ready, icon: CheckCircle2, color: 'text-[#5E9A64]', bg: 'bg-[#E6F2E8]' },
    { label: 'Processing', value: stats.processing, icon: Clock, color: 'text-[#C49A2A]', bg: 'bg-[#FFF6DC]' },
    { label: 'Error', value: stats.error, icon: AlertCircle, color: 'text-[#D45B5B]', bg: 'bg-[#FDE8E8]' },
    { label: '9:16 Reels', value: data.filter(v => v.aspectRatio === '9:16').length, icon: Film, color: 'text-[#8B5FBF]', bg: 'bg-[#F0E6F8]' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Video Library</h2>
          <p className="text-sm text-[#7A8599] mt-1">
            Centralized video asset management. Upload, manage, and reuse videos across modules and reels.
          </p>
        </div>
        <Button
          onClick={openUploadDialog}
          className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9 shrink-0"
        >
          <Upload className="w-4 h-4 mr-1.5" /> Upload Video
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {statCards.map((s) => (
          <Card key={s.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1A2744]">{s.value}</p>
                <p className="text-xs text-[#7A8599]">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter Bar */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative flex-1 w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
              <Input
                placeholder="Search by title or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm w-full"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Statuses</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="uploading">Uploading</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select value={ratioFilter} onValueChange={setRatioFilter}>
              <SelectTrigger className="w-full sm:w-44 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                <SelectValue placeholder="Aspect Ratio" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Ratios</SelectItem>
                <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Recent">Recent</SelectItem>
                <SelectItem value="Duration">Duration</SelectItem>
                <SelectItem value="Size">Size</SelectItem>
                <SelectItem value="Most Used">Most Used</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Operations */}
      {selected.size > 0 && (
        <Card className="bg-[#FFF8ED] border-[#C49A2A] rounded-2xl shadow-sm">
          <CardContent className="p-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-[#1A2744]">
              {selected.size} selected
            </span>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => { setBulkAction('archive'); setBulkDialogOpen(true); }}
            >
              <Archive className="w-3 h-3 mr-1" /> Bulk Archive
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#E8E0D4] rounded-[8px] text-xs"
              onClick={() => { setBulkAction('tag'); setBulkDialogOpen(true); }}
            >
              <Tag className="w-3 h-3 mr-1" /> Bulk Tag
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 border-[#D45B5B] text-[#D45B5B] rounded-[8px] text-xs hover:bg-[#FDE8E8]"
              onClick={() => { setBulkAction('delete'); setBulkDialogOpen(true); }}
            >
              <Trash2 className="w-3 h-3 mr-1" /> Bulk Delete
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 rounded-[8px] text-xs ml-auto"
              onClick={() => setSelected(new Set())}
            >
              Clear selection
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Video Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-3 w-10">
                    <Checkbox
                      checked={filtered.length > 0 && selected.size === filtered.length}
                      onCheckedChange={toggleSelectAll}
                    />
                  </th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Thumbnail</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title / Tags</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Duration</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Resolution</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Aspect Ratio</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Source</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Size</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Language</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Usage</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Uploaded By</th>
                  <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((video) => (
                  <tr
                    key={video.id}
                    className={`border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors ${
                      selected.has(video.id) ? 'bg-[#E1EFF6]/30' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <Checkbox
                        checked={selected.has(video.id)}
                        onCheckedChange={() => toggleSelect(video.id)}
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div
                        className={`rounded-[8px] bg-[#F5EFE3] flex items-center justify-center shrink-0 ${
                          video.aspectRatio === '9:16' ? 'w-7 h-12' : 'w-14 h-8'
                        }`}
                      >
                        <Play className="w-3 h-3 text-[#7A8599]" />
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div>
                        <p className="font-medium text-[#1A2744] text-sm truncate max-w-[200px]">
                          {video.originalName}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {video.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]"
                            >
                              {tag}
                            </span>
                          ))}
                          {video.tags.length > 3 && (
                            <span className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]">
                              +{video.tags.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[#7A8599]">{formatDuration(video.duration)}</td>
                    <td className="py-3 px-3 text-[#7A8599]">{video.resolution || '—'}</td>
                    <td className="py-3 px-3">
                      {video.aspectRatio === '16:9' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E1EFF6] text-[#6BA5C4]">16:9</span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0E6F8] text-[#8B5FBF]">9:16</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {video.source === 'upload' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E6F2E8] text-[#5E9A64]">Upload</span>
                      ) : video.source === 'library' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E1EFF6] text-[#6BA5C4]">Library</span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF6DC] text-[#C49A2A]">UGC</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-[#7A8599]">{formatFileSize(video.fileSizeMb)}</td>
                    <td className="py-3 px-3 text-[#7A8599]">{video.language || '—'}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${statusBadgeClass[video.status]}`}
                      >
                        {video.status === 'processing' && <Clock className="w-3 h-3 mr-1" />}
                        {video.status === 'error' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {video.status === 'ready' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {video.status === 'uploading' && <Upload className="w-3 h-3 mr-1" />}
                        {video.status}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`font-medium ${
                          video.usageCount > 0 ? 'text-[#5E9A64]' : 'text-[#7A8599]'
                        }`}
                      >
                        {video.usageCount}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div>
                        <p className="text-[#1A2744] text-xs font-medium">{video.uploadedBy}</p>
                        <p className="text-[10px] text-[#7A8599]">{video.uploadedAt}</p>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-[#E1EFF6]"
                          title="View Details"
                          onClick={() => openDetails(video)}
                        >
                          <Eye className="w-3.5 h-3.5 text-[#6BA5C4]" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-[#E1EFF6]"
                          title="Replace"
                          onClick={() =>
                            toast({ title: 'Replace video', description: 'Replace flow initiated.' })
                          }
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-[#6BA5C4]" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-[#FDE8E8]"
                          title="Delete"
                          onClick={() => openDeleteDialog(video)}
                        >
                          <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={13} className="py-12 text-center text-[#7A8599]">
                      <Video className="w-10 h-10 mx-auto mb-2 text-[#E8E0D4]" />
                      <p>No videos found.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">Upload Video</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {uploadPhase === 'idle' && (
              <div className="border-2 border-dashed border-[#E8E0D4] rounded-xl p-8 text-center">
                <FileVideo className="w-10 h-10 text-[#7A8599] mx-auto mb-3" />
                <p className="text-sm text-[#7A8599] mb-3">Select a video file to upload</p>
                <Label htmlFor="video-upload" className="cursor-pointer">
                  <div className="inline-flex items-center gap-1.5 bg-[#5E9A64] hover:bg-[#3D6B42] text-white px-4 py-2 rounded-[10px] text-sm font-medium transition-colors">
                    <Upload className="w-4 h-4" /> Choose File
                  </div>
                </Label>
                <input
                  id="video-upload"
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleFileSelect}
                />
                <p className="text-[10px] text-[#7A8599] mt-2">MP4, MOV, AVI up to 500MB</p>
              </div>
            )}

            {uploadPhase === 'uploading' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FileVideo className="w-8 h-8 text-[#6BA5C4] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A2744] truncate">{uploadFileName}</p>
                    <p className="text-xs text-[#7A8599]">Uploading...</p>
                  </div>
                  <span className="text-sm font-semibold text-[#6BA5C4]">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2 bg-[#E8E0D4]" />
              </div>
            )}

            {uploadPhase === 'processing' && (
              <div className="space-y-3 text-center py-4">
                <div className="w-14 h-14 rounded-full bg-[#FFF6DC] flex items-center justify-center mx-auto animate-pulse">
                  <Clock className="w-7 h-7 text-[#C49A2A]" />
                </div>
                <p className="text-sm font-medium text-[#1A2744]">Processing...</p>
                <p className="text-xs text-[#7A8599]">
                  Transcoding and generating thumbnails. This may take a moment.
                </p>
              </div>
            )}

            {uploadPhase === 'ready' && (
              <div className="space-y-3 text-center py-4">
                <div className="w-14 h-14 rounded-full bg-[#E6F2E8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-[#5E9A64]" />
                </div>
                <p className="text-sm font-medium text-[#1A2744]">Ready!</p>
                <p className="text-xs text-[#7A8599]">
                  {uploadFileName} has been processed and is ready to use.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            {uploadPhase === 'ready' ? (
              <Button
                onClick={confirmUpload}
                className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]"
              >
                Add to Library
              </Button>
            ) : uploadPhase !== 'idle' ? (
              <Button variant="outline" onClick={() => setUploadDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">
                Cancel
              </Button>
            ) : null}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Video Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">Video Details</DialogTitle>
          </DialogHeader>
          {detailVideo && (
            <div className="space-y-4 py-2">
              {/* Thumbnail Preview */}
              {detailVideo.aspectRatio === '9:16' ? (
                <div className="h-56 w-32 mx-auto rounded-xl bg-[#F5EFE3] flex items-center justify-center">
                  <Play className="w-10 h-10 text-[#7A8599]" />
                </div>
              ) : (
                <div className="h-40 w-full rounded-xl bg-[#F5EFE3] flex items-center justify-center">
                  <Play className="w-10 h-10 text-[#7A8599]" />
                </div>
              )}

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Original Name</p>
                  <p className="text-sm font-medium text-[#1A2744] break-all">{detailVideo.originalName}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Status</p>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${statusBadgeClass[detailVideo.status]}`}
                  >
                    {detailVideo.status}
                  </span>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Storage Path</p>
                  <p className="text-sm text-[#1A2744] break-all">{detailVideo.storagePath}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">CDN URL</p>
                  <p className="text-sm text-[#6BA5C4] break-all">{detailVideo.cdnUrl || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Duration</p>
                  <p className="text-sm font-medium text-[#1A2744]">{formatDuration(detailVideo.duration)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Resolution</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.resolution || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Aspect Ratio</p>
                  {detailVideo.aspectRatio === '16:9' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E1EFF6] text-[#6BA5C4]">16:9</span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0E6F8] text-[#8B5FBF]">9:16</span>
                  )}
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Source</p>
                  {detailVideo.source === 'upload' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E6F2E8] text-[#5E9A64]">Upload</span>
                  ) : detailVideo.source === 'library' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E1EFF6] text-[#6BA5C4]">Library</span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF6DC] text-[#C49A2A]">UGC</span>
                  )}
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Codec</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.codec || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">File Size</p>
                  <p className="text-sm text-[#1A2744]">{formatFileSize(detailVideo.fileSizeMb)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">FPS</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.fps || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Audio Channels</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.audioChannels || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Language</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.language || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Uploaded By</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.uploadedBy}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Uploaded At</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.uploadedAt}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Processed At</p>
                  <p className="text-sm text-[#1A2744]">{detailVideo.processedAt || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#7A8599] uppercase tracking-wide">Usage Count</p>
                  <p className="text-sm font-semibold text-[#5E9A64]">{detailVideo.usageCount} modules/reels</p>
                </div>
              </div>

              {/* Tags */}
              <div>
                <p className="text-[10px] text-[#7A8599] uppercase tracking-wide mb-1">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {detailVideo.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-[#F5EFE3] rounded-full text-xs text-[#7A8599]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Delete Protection Warning */}
              {detailVideo.usageCount > 0 && (
                <div className="flex items-start gap-2 p-3 bg-[#FFF6DC] rounded-xl border border-[#C49A2A]/30">
                  <AlertCircle className="w-4 h-4 text-[#C49A2A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#C49A2A]">
                    Cannot delete — used by {detailVideo.usageCount} modules/reels. Remove references first.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 border-[#6BA5C4] text-[#6BA5C4] rounded-[10px] hover:bg-[#E1EFF6]"
                  onClick={() => {
                    setDetailsDialogOpen(false);
                    toast({ title: 'Replace video', description: 'Replace flow initiated.' });
                  }}
                >
                  <RefreshCw className="w-4 h-4 mr-1.5" /> Replace Video
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-[#D45B5B] text-[#D45B5B] rounded-[10px] hover:bg-[#FDE8E8]"
                  onClick={() => {
                    setDetailsDialogOpen(false);
                    openDeleteDialog(detailVideo);
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-1.5" /> Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">Delete Video</DialogTitle>
          </DialogHeader>
          {deleteTarget && (
            <div className="space-y-3 py-2">
              {deleteTarget.usageCount > 0 ? (
                <div className="flex items-start gap-2 p-3 bg-[#FDE8E8] rounded-xl border border-[#D45B5B]/30">
                  <AlertCircle className="w-5 h-5 text-[#D45B5B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#D45B5B]">Cannot delete</p>
                    <p className="text-xs text-[#D45B5B]/80 mt-1">
                      This video is used by {deleteTarget.usageCount} modules/reels. Remove all references before deleting.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm text-[#7A8599]">
                    Are you sure you want to delete{' '}
                    <span className="font-medium text-[#1A2744]">{deleteTarget.originalName}</span>?
                    This action cannot be undone.
                  </p>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setDeleteDialogOpen(false)}
                      className="border-[#E8E0D4] rounded-[10px]"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={confirmDelete}
                      className="bg-[#D45B5B] hover:bg-[#B84545] text-white rounded-[10px]"
                    >
                      Delete
                    </Button>
                  </DialogFooter>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Bulk Action Confirmation Dialog */}
      <Dialog open={bulkDialogOpen} onOpenChange={setBulkDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">
              {bulkAction === 'delete' ? 'Bulk Delete' : bulkAction === 'archive' ? 'Bulk Archive' : 'Bulk Tag'}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-[#7A8599]">
            Are you sure you want to {bulkAction} {selected.size} video(s)?
            {bulkAction === 'delete' && ' This action cannot be undone.'}
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setBulkDialogOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBulkAction}
              className={`rounded-[10px] text-white ${
                bulkAction === 'delete'
                  ? 'bg-[#D45B5B] hover:bg-[#B84545]'
                  : 'bg-[#5E9A64] hover:bg-[#3D6B42]'
              }`}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
