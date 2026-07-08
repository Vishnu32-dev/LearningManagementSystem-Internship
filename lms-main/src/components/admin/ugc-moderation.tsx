'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Eye,
  MapPin,
  Calendar,
  AlertTriangle,
  Play,
  Globe,
  Tag,
  Plus,
  X,
  ChevronDown,
  Video,
  History,
  Filter,
} from 'lucide-react';
import { ugcSubmissions, ugcLanguages, ugcTagOptions, type UGCSubmission } from './data';

const statusBadgeClass: Record<string, string> = {
  Pending: 'bg-[#FFF6DC] text-[#C49A2A]',
  Approved: 'bg-[#E6F2E8] text-[#5E9A64]',
  Rejected: 'bg-[#FDE8E8] text-[#D45B5B]',
  'Under Review': 'bg-[#E1EFF6] text-[#6BA5C4]',
};

const statusIconMap: Record<string, React.ElementType> = {
  Pending: Clock,
  Approved: CheckCircle2,
  Rejected: XCircle,
  'Under Review': Eye,
};

const reviewParamDefs = [
  { key: 'brandCompliance', label: 'Brand Compliance' },
  { key: 'productAccuracy', label: 'Product Accuracy' },
  { key: 'videoQuality', label: 'Video Quality' },
  { key: 'languageAppropriateness', label: 'Language Appropriateness' },
  { key: 'competitiveClaims', label: 'Competitive Claims' },
  { key: 'legalCompliance', label: 'Legal Compliance' },
] as const;

type ReviewScores = Record<string, number>;

const defaultScores: ReviewScores = {
  brandCompliance: 5,
  productAccuracy: 5,
  videoQuality: 5,
  languageAppropriateness: 5,
  competitiveClaims: 5,
  legalCompliance: 5,
};

function formatTimeAgo(dateStr: string): string {
  if (!dateStr) return '';
  const now = new Date('2026-06-03');
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
}

function StatusBadge({ status }: { status: string }) {
  const Icon = statusIconMap[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[status] || 'bg-[#F5EFE3] text-[#7A8599]'}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {status}
    </span>
  );
}

export default function UGCModeration() {
  const { toast } = useToast();
  const [data, setData] = useState<UGCSubmission[]>(ugcSubmissions);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewing, setReviewing] = useState<UGCSubmission | null>(null);
  const [scores, setScores] = useState<ReviewScores>(defaultScores);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejecting, setRejecting] = useState<UGCSubmission | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Editable fields in review dialog
  const [editLanguage, setEditLanguage] = useState('');
  const [editTags, setEditTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [tagDropdownOpen, setTagDropdownOpen] = useState(false);

  const pendingSubs = data.filter((s) => s.status === 'Pending');
  const underReviewSubs = data.filter((s) => s.status === 'Under Review');
  const approvedSubs = data.filter((s) => s.status === 'Approved');
  const rejectedSubs = data.filter((s) => s.status === 'Rejected');

  const getFilteredByTab = () => {
    let base: UGCSubmission[];
    switch (activeTab) {
      case 'pending': base = pendingSubs; break;
      case 'under-review': base = underReviewSubs; break;
      case 'approved': base = approvedSubs; break;
      case 'rejected': base = rejectedSubs; break;
      default: base = data;
    }
    return base.filter((s) =>
      s.championName.toLowerCase().includes(search.toLowerCase()) ||
      s.videoTitle.toLowerCase().includes(search.toLowerCase())
    );
  };

  const filteredSubs = getFilteredByTab();

  const openReview = (sub: UGCSubmission) => {
    setReviewing(sub);
    setScores(sub.reviewParams ? { ...sub.reviewParams } : { ...defaultScores });
    setEditLanguage(sub.language);
    setEditTags([...sub.tags]);
    setTagInput('');
    setTagDropdownOpen(false);
    setReviewDialogOpen(true);
  };

  const handleAddTag = (tag: string) => {
    if (!editTags.includes(tag)) {
      setEditTags([...editTags, tag]);
    }
    setTagDropdownOpen(false);
  };

  const handleRemoveTag = (tag: string) => {
    setEditTags(editTags.filter((t) => t !== tag));
  };

  const handleTagInputChange = (value: string) => {
    setTagInput(value);
    setTagDropdownOpen(value.length > 0);
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
      if (!editTags.includes(newTag)) {
        setEditTags([...editTags, newTag]);
      }
      setTagInput('');
      setTagDropdownOpen(false);
    }
  };

  const filteredTagOptions = ugcTagOptions.filter(
    (tag) =>
      !editTags.includes(tag) &&
      tag.includes(tagInput.toLowerCase())
  );

  const updateSubmissionFields = (id: number, updates: Partial<UGCSubmission>) => {
    setData(data.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const handleApprove = () => {
    if (!reviewing) return;
    const now = new Date();
    const reviewedAtStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setData(data.map((s) =>
      s.id === reviewing.id
        ? {
            ...s,
            status: 'Approved' as const,
            reviewParams: { ...scores } as UGCSubmission['reviewParams'],
            language: editLanguage,
            tags: [...editTags],
            reviewedAt: reviewedAtStr,
          }
        : s
    ));
    setReviewDialogOpen(false);
    toast({ title: 'UGC Approved', description: `${reviewing.videoTitle} has been approved.` });
  };

  const openReject = (sub: UGCSubmission) => {
    setRejecting(sub);
    setRejectReason('');
    setRejectDialogOpen(true);
  };

  const handleReject = () => {
    if (!rejecting) return;
    const now = new Date();
    const reviewedAtStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setData(data.map((s) =>
      s.id === rejecting.id
        ? { ...s, status: 'Rejected' as const, rejectReason, reviewedAt: reviewedAtStr }
        : s
    ));
    setRejectDialogOpen(false);
    setReviewDialogOpen(false);
    toast({ title: 'UGC Rejected', description: `${rejecting.videoTitle} has been rejected.` });
  };

  const handleSaveEdits = () => {
    if (!reviewing) return;
    updateSubmissionFields(reviewing.id, { language: editLanguage, tags: [...editTags] });
    toast({ title: 'Changes Saved', description: `Language and tags updated for "${reviewing.videoTitle}".` });
  };

  // Card render helper for each submission
  const renderSubmissionCard = (sub: UGCSubmission, showActions = true) => (
    <Card key={sub.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-20 h-14 rounded-[10px] bg-[#F5EFE3] flex items-center justify-center shrink-0 relative overflow-hidden">
            <Video className="w-6 h-6 text-[#7A8599]" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
              <Play className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-[#1A2744] text-sm truncate">{sub.videoTitle}</h3>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={sub.status} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <Avatar className="w-7 h-7">
            <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-semibold">
              {sub.avatar}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs font-medium text-[#1A2744]">{sub.championName}</p>
            <div className="flex items-center gap-2 text-[10px] text-[#7A8599]">
              <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" />{sub.region}</span>
              <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{sub.submissionDate}</span>
              <span className="text-[#7A8599]/60">{formatTimeAgo(sub.submissionDate)}</span>
            </div>
          </div>
        </div>

        {/* Language & Tags info on card */}
        <div className="flex items-center gap-2 mb-3 text-[10px]">
          <span className="flex items-center gap-1 text-[#6BA5C4]">
            <Globe className="w-3 h-3" /> {sub.language}
          </span>
          <span className="text-[#E8E0D4]">|</span>
          <div className="flex items-center gap-1 flex-wrap">
            <Tag className="w-3 h-3 text-[#7A8599]" />
            {sub.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">
                {tag}
              </span>
            ))}
            {sub.tags.length > 2 && (
              <span className="text-[#7A8599]">+{sub.tags.length - 2}</span>
            )}
          </div>
        </div>

        {/* Review deadline for pending items */}
        {sub.reviewDeadline && (
          <div className="flex items-center gap-1 text-[10px] text-[#C49A2A] mb-3">
            <Clock className="w-3 h-3" />
            <span>Review deadline: {sub.reviewDeadline}</span>
          </div>
        )}

        {/* Status-specific info */}
        {sub.status === 'Rejected' && sub.rejectReason && (
          <div className="flex items-start gap-1.5 text-[10px] text-[#D45B5B] mb-3 bg-[#FDE8E8] rounded-lg p-2">
            <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
            <span>{sub.rejectReason}</span>
          </div>
        )}
        {sub.status === 'Approved' && sub.reviewParams && (
          <div className="flex items-center gap-1.5 text-[10px] text-[#5E9A64] mb-3 bg-[#E6F2E8] rounded-lg p-2">
            <CheckCircle2 className="w-3 h-3 shrink-0" />
            <span>Avg Score: {Math.round(Object.values(sub.reviewParams).reduce((a, b) => a + b, 0) / Object.values(sub.reviewParams).length)}/10</span>
          </div>
        )}
        {sub.status === 'Under Review' && (
          <div className="flex items-center gap-1.5 text-[10px] text-[#6BA5C4] mb-3 bg-[#E1EFF6] rounded-lg p-2">
            <Eye className="w-3 h-3 shrink-0" />
            <span>Currently being reviewed by admin</span>
          </div>
        )}

        {showActions && (
          <div className="flex items-center gap-2">
            {(sub.status === 'Pending' || sub.status === 'Under Review') && (
              <>
                <Button
                  onClick={() => openReview(sub)}
                  className="flex-1 bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-8 text-xs"
                >
                  <Eye className="w-3.5 h-3.5 mr-1" /> Review
                </Button>
                <Button
                  variant="outline"
                  onClick={() => openReject(sub)}
                  className="border-[#D45B5B] text-[#D45B5B] hover:bg-[#FDE8E8] rounded-[10px] h-8 text-xs"
                >
                  <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                </Button>
              </>
            )}
            {sub.status === 'Approved' && (
              <Button
                variant="outline"
                onClick={() => openReview(sub)}
                className="flex-1 border-[#5E9A64] text-[#5E9A64] hover:bg-[#E6F2E8] rounded-[10px] h-8 text-xs"
              >
                <Eye className="w-3.5 h-3.5 mr-1" /> View Details
              </Button>
            )}
            {sub.status === 'Rejected' && (
              <Button
                variant="outline"
                onClick={() => openReview(sub)}
                className="flex-1 border-[#7A8599] text-[#7A8599] hover:bg-[#F5EFE3] rounded-[10px] h-8 text-xs"
              >
                <Eye className="w-3.5 h-3.5 mr-1" /> View Details
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );

  // Table row render helper for history views
  const renderSubmissionRow = (sub: UGCSubmission) => (
    <tr key={sub.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <Avatar className="w-6 h-6">
            <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[9px] font-semibold">{sub.avatar}</AvatarFallback>
          </Avatar>
          <span className="font-medium text-[#1A2744] text-xs">{sub.championName}</span>
        </div>
      </td>
      <td className="py-3 px-4 text-[#1A2744] text-xs">{sub.videoTitle}</td>
      <td className="py-3 px-4">
        <span className="flex items-center gap-1 text-[#6BA5C4] text-xs">
          <Globe className="w-3 h-3" /> {sub.language}
        </span>
      </td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-1 flex-wrap">
          {sub.tags.map((tag) => (
            <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className="py-3 px-4 text-[#7A8599] text-xs">{sub.region}</td>
      <td className="py-3 px-4">
        <div className="flex flex-col">
          <span className="text-[#7A8599] text-xs">{sub.submissionDate}</span>
          <span className="text-[10px] text-[#7A8599]/60">{formatTimeAgo(sub.submissionDate)}</span>
        </div>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={sub.status} />
      </td>
      <td className="py-3 px-4 text-xs text-[#7A8599] max-w-[200px]">
        {sub.status === 'Rejected' && sub.rejectReason ? (
          <span className="flex items-start gap-1 text-[#D45B5B]">
            <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
            {sub.rejectReason}
          </span>
        ) : sub.reviewParams ? (
          <span className="text-[#5E9A64]">
            Avg: {Math.round(Object.values(sub.reviewParams).reduce((a, b) => a + b, 0) / Object.values(sub.reviewParams).length)}/10
          </span>
        ) : sub.reviewDeadline ? (
          <span className="text-[#C49A2A] flex items-center gap-0.5">
            <Clock className="w-3 h-3" /> Due: {sub.reviewDeadline}
          </span>
        ) : '-'}
      </td>
    </tr>
  );

  const tabCounts = {
    all: data.length,
    pending: pendingSubs.length,
    'under-review': underReviewSubs.length,
    approved: approvedSubs.length,
    rejected: rejectedSubs.length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">UGC Moderation</h2>
        <p className="text-sm text-[#7A8599] mt-1">Review and moderate user-generated content submissions.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'All Submissions', value: data.length, color: '#1A2744', icon: History },
          { label: 'Pending Review', value: pendingSubs.length, color: '#C49A2A', icon: Clock },
          { label: 'Under Review', value: underReviewSubs.length, color: '#6BA5C4', icon: Eye },
          { label: 'Approved', value: approvedSubs.length, color: '#5E9A64', icon: CheckCircle2 },
          { label: 'Rejected', value: rejectedSubs.length, color: '#D45B5B', icon: XCircle },
        ].map((stat) => (
          <Card key={stat.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4 text-center">
              <stat.icon className="w-5 h-5 mx-auto mb-1" style={{ color: stat.color }} />
              <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-[10px] text-[#7A8599] mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px] flex-wrap h-auto gap-0.5 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-[#1A2744] data-[state=active]:text-white rounded-[8px] text-xs px-3 py-1.5">
              <History className="w-3.5 h-3.5 mr-1" /> All ({tabCounts.all})
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px] text-xs px-3 py-1.5">
              <Clock className="w-3.5 h-3.5 mr-1" /> Pending ({tabCounts.pending})
            </TabsTrigger>
            <TabsTrigger value="under-review" className="data-[state=active]:bg-[#6BA5C4] data-[state=active]:text-white rounded-[8px] text-xs px-3 py-1.5">
              <Eye className="w-3.5 h-3.5 mr-1" /> Under Review ({tabCounts['under-review']})
            </TabsTrigger>
            <TabsTrigger value="approved" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px] text-xs px-3 py-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Approved ({tabCounts.approved})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="data-[state=active]:bg-[#D45B5B] data-[state=active]:text-white rounded-[8px] text-xs px-3 py-1.5">
              <XCircle className="w-3.5 h-3.5 mr-1" /> Rejected ({tabCounts.rejected})
            </TabsTrigger>
          </TabsList>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
            <Input
              placeholder="Search submissions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
            />
          </div>
        </div>

        {/* ==================== ALL TAB ==================== */}
        <TabsContent value="all" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#1A2744]" />
                <CardTitle className="text-base font-semibold text-[#1A2744]">All Submissions</CardTitle>
              </div>
              <p className="text-xs text-[#7A8599]">Complete history of all UGC submissions with status and timestamps</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Video Title</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tags</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Date</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubs.map(renderSubmissionRow)}
                    {filteredSubs.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599]">No submissions found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== PENDING TAB ==================== */}
        <TabsContent value="pending" className="mt-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-[#C49A2A]" />
            <h3 className="text-sm font-semibold text-[#1A2744]">Pending Review</h3>
            <Badge className="bg-[#FFF6DC] text-[#C49A2A] hover:bg-[#FFF6DC] text-[10px] px-2 py-0.5">{pendingSubs.length} submissions</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredSubs.map((sub) => renderSubmissionCard(sub, true))}
            {filteredSubs.length === 0 && (
              <div className="col-span-full py-12 text-center text-[#7A8599]">No pending submissions.</div>
            )}
          </div>
        </TabsContent>

        {/* ==================== UNDER REVIEW TAB ==================== */}
        <TabsContent value="under-review" className="mt-4">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-[#6BA5C4]" />
            <h3 className="text-sm font-semibold text-[#1A2744]">Under Review</h3>
            <Badge className="bg-[#E1EFF6] text-[#6BA5C4] hover:bg-[#E1EFF6] text-[10px] px-2 py-0.5">{underReviewSubs.length} submissions</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredSubs.map((sub) => renderSubmissionCard(sub, true))}
            {filteredSubs.length === 0 && (
              <div className="col-span-full py-12 text-center text-[#7A8599]">No submissions under review.</div>
            )}
          </div>
        </TabsContent>

        {/* ==================== APPROVED TAB ==================== */}
        <TabsContent value="approved" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#5E9A64]" />
                <CardTitle className="text-base font-semibold text-[#1A2744]">Approved Submissions</CardTitle>
              </div>
              <p className="text-xs text-[#7A8599]">UGC content that has been reviewed and approved. Shows review scores and approval time.</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Video Title</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tags</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Submitted</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Reviewed At</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Review Score</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Featured</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubs.map((sub) => (
                      <tr key={sub.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[9px] font-semibold">{sub.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-[#1A2744] text-xs">{sub.championName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1A2744] text-xs">{sub.videoTitle}</td>
                        <td className="py-3 px-4">
                          <span className="flex items-center gap-1 text-[#6BA5C4] text-xs">
                            <Globe className="w-3 h-3" /> {sub.language}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 flex-wrap">
                            {sub.tags.map((tag) => (
                              <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">{tag}</span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#7A8599] text-xs">{sub.region}</td>
                        <td className="py-3 px-4">
                          <div className="flex flex-col">
                            <span className="text-[#7A8599] text-xs">{sub.submissionDate}</span>
                            <span className="text-[10px] text-[#5E9A64]">{formatTimeAgo(sub.submissionDate)}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4"><StatusBadge status={sub.status} /></td>
                        <td className="py-3 px-4">
                          {sub.reviewedAt ? (
                            <div className="flex flex-col">
                              <span className="text-[10px] text-[#5E9A64] font-medium">Reviewed: {sub.reviewedAt}</span>
                              <span className="text-[10px] text-[#7A8599]/60">{formatTimeAgo(sub.reviewedAt.split(' ')[0])}</span>
                            </div>
                          ) : '-'}
                        </td>
                        <td className="py-3 px-4">
                          {sub.reviewParams ? (
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                                <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${(Object.values(sub.reviewParams).reduce((a, b) => a + b, 0) / Object.values(sub.reviewParams).length) * 10}%` }} />
                              </div>
                              <span className="text-[10px] font-semibold text-[#5E9A64]">
                                {Math.round(Object.values(sub.reviewParams).reduce((a, b) => a + b, 0) / Object.values(sub.reviewParams).length)}/10
                              </span>
                            </div>
                          ) : '-'}
                        </td>
                        <td className="py-3 px-4">
                          {sub.featured ? (
                            <Badge className="bg-[#FFF6DC] text-[#C49A2A] hover:bg-[#FFF6DC] text-[9px] px-1.5 py-0 h-5 rounded-full">Featured</Badge>
                          ) : (
                            <span className="text-[#7A8599] text-[10px]">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {filteredSubs.length === 0 && (
                      <tr><td colSpan={10} className="py-8 text-center text-[#7A8599]">No approved submissions.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== REJECTED TAB ==================== */}
        <TabsContent value="rejected" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#D45B5B]" />
                <CardTitle className="text-base font-semibold text-[#1A2744]">Rejected Submissions</CardTitle>
              </div>
              <p className="text-xs text-[#7A8599]">UGC content that was not approved. Shows rejection reasons and timestamps.</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Video Title</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tags</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Submitted</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Reviewed At</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Rejection Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubs.map((sub) => (
                      <tr key={sub.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="bg-[#FDE8E8] text-[#D45B5B] text-[9px] font-semibold">{sub.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-[#1A2744] text-xs">{sub.championName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1A2744] text-xs">{sub.videoTitle}</td>
                        <td className="py-3 px-4">
                          <span className="flex items-center gap-1 text-[#6BA5C4] text-xs">
                            <Globe className="w-3 h-3" /> {sub.language}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 flex-wrap">
                            {sub.tags.map((tag) => (
                              <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">{tag}</span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#7A8599] text-xs">{sub.region}</td>
                        <td className="py-3 px-4">
                          <div className="flex flex-col">
                            <span className="text-[#7A8599] text-xs">{sub.submissionDate}</span>
                            <span className="text-[10px] text-[#D45B5B]">{formatTimeAgo(sub.submissionDate)}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4"><StatusBadge status={sub.status} /></td>
                        <td className="py-3 px-4">
                          {sub.reviewedAt ? (
                            <div className="flex flex-col">
                              <span className="text-[10px] text-[#D45B5B] font-medium">Rejected: {sub.reviewedAt}</span>
                              <span className="text-[10px] text-[#7A8599]/60">{formatTimeAgo(sub.reviewedAt.split(' ')[0])}</span>
                            </div>
                          ) : '-'}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#D45B5B] max-w-[250px]">
                          {sub.rejectReason ? (
                            <span className="flex items-start gap-1">
                              <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
                              {sub.rejectReason}
                            </span>
                          ) : '-'}
                        </td>
                      </tr>
                    ))}
                    {filteredSubs.length === 0 && (
                      <tr><td colSpan={9} className="py-8 text-center text-[#7A8599]">No rejected submissions.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] text-lg">Review UGC Submission</DialogTitle>
          </DialogHeader>
          {reviewing && (
            <div className="space-y-5 py-2">
              {/* Video Player Section */}
              <div className="bg-black rounded-[10px] overflow-hidden">
                <video
                  key={reviewing.videoUrl}
                  className="w-full aspect-video object-contain"
                  controls
                  preload="metadata"
                  poster=""
                >
                  <source src={reviewing.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Video Info */}
              <div className="bg-[#F5EFE3] rounded-[10px] p-4">
                <p className="font-semibold text-[#1A2744] text-sm">{reviewing.videoTitle}</p>
                <p className="text-xs text-[#7A8599] mt-1">by {reviewing.championName} &bull; {reviewing.region} &bull; {reviewing.submissionDate}</p>
                <div className="flex items-center gap-2 mt-2">
                  <StatusBadge status={reviewing.status} />
                  {reviewing.reviewDeadline && (
                    <span className="text-[10px] text-[#C49A2A] flex items-center gap-0.5">
                      <Clock className="w-3 h-3" /> Review deadline: {reviewing.reviewDeadline}
                    </span>
                  )}
                </div>
              </div>

              {/* Editable Language */}
              <div className="space-y-2">
                <Label className="text-[#1A2744] text-sm font-medium flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#6BA5C4]" /> Language
                </Label>
                <Select value={editLanguage} onValueChange={setEditLanguage}>
                  <SelectTrigger className="w-full bg-white border-[#E8E0D4] rounded-[10px] h-9 text-sm">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    {ugcLanguages.map((lang) => (
                      <SelectItem key={lang} value={lang} className="text-sm">
                        {lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Editable Tags */}
              <div className="space-y-2">
                <Label className="text-[#1A2744] text-sm font-medium flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-[#7A8599]" /> Tags
                </Label>
                <div className="bg-white border border-[#E8E0D4] rounded-[10px] p-3 space-y-2">
                  {/* Current tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {editTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-[#E6F2E8] text-[#3D6B42] text-xs px-2.5 py-1 rounded-full gap-1 pr-1 cursor-default"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-0.5 hover:bg-[#3D6B42] hover:text-white rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                    {editTags.length === 0 && (
                      <span className="text-xs text-[#7A8599] italic">No tags added yet</span>
                    )}
                  </div>

                  {/* Tag input with dropdown */}
                  <div className="relative">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Input
                          placeholder="Search or type to add tag..."
                          value={tagInput}
                          onChange={(e) => handleTagInputChange(e.target.value)}
                          onKeyDown={handleTagInputKeyDown}
                          className="h-8 text-xs bg-[#F5EFE3] border-[#E8E0D4] rounded-[8px] pr-8"
                        />
                        <Plus className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7A8599]" />
                      </div>
                    </div>
                    {/* Tag dropdown suggestions */}
                    {tagDropdownOpen && filteredTagOptions.length > 0 && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#E8E0D4] rounded-[10px] shadow-lg z-50 max-h-32 overflow-y-auto">
                        {filteredTagOptions.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => handleAddTag(tag)}
                            className="w-full text-left px-3 py-1.5 text-xs text-[#1A2744] hover:bg-[#F5EFE3] transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-[#E8E0D4]" />

              {/* Review Scores */}
              <div>
                <h4 className="text-sm font-semibold text-[#1A2744] mb-3">Review Parameters</h4>
                <div className="space-y-4">
                  {reviewParamDefs.map((param) => (
                    <div key={param.key} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label className="text-[#1A2744] text-sm font-medium">{param.label}</Label>
                        <span className="text-sm font-bold text-[#5E9A64]">{scores[param.key] || 5}/10</span>
                      </div>
                      <Slider
                        value={[scores[param.key] || 5]}
                        onValueChange={(v) => setScores({ ...scores, [param.key]: v[0] })}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <Button onClick={handleApprove} className="flex-1 bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSaveEdits}
                  className="flex-1 border-[#6BA5C4] text-[#6BA5C4] hover:bg-[#E1EFF6] rounded-[10px]"
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setReviewDialogOpen(false);
                    openReject(reviewing);
                  }}
                  className="flex-1 border-[#D45B5B] text-[#D45B5B] hover:bg-[#FDE8E8] rounded-[10px]"
                >
                  <XCircle className="w-4 h-4 mr-1" /> Reject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">Reject UGC Submission</DialogTitle>
          </DialogHeader>
          {rejecting && (
            <div className="space-y-4 py-2">
              <div className="bg-[#FDE8E8] rounded-[10px] p-3">
                <p className="font-semibold text-[#D45B5B] text-sm">{rejecting.videoTitle}</p>
                <p className="text-xs text-[#7A8599] mt-1">by {rejecting.championName}</p>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Reason for Rejection</Label>
                <Textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Provide a clear reason for the rejection..."
                  className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[100px]"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={handleReject} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px]">Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
