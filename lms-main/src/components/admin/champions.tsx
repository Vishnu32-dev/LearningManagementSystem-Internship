'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChartContainer } from '@/components/ui/chart';
import { useToast } from '@/hooks/use-toast';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from 'recharts';
import {
  Search,
  Download,
  Users,
  UserCheck,
  AlertTriangle,
  Zap,
  Flame,
  MoreHorizontal,
  Eye,
  TrendingUp,
  ShieldBan,
  ShieldCheck,
  KeyRound,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Clock,
  Award,
  BookOpen,
  CheckCircle2,
  PlayCircle,
  CircleDot,
  ChevronDown,
} from 'lucide-react';
import {
  champions,
  type Champion,
  championActivityTimeline,
  championXPWeekly,
  championModuleProgress,
  regionOptions,
  tierOptions,
  roleOptions,
} from './data';

// ---------- Chart Config ----------
const lineChartConfig = {
  xp: {
    label: 'XP Earned',
    color: '#6BA5C4',
  },
};

// ---------- Badge helpers ----------
const tierBadgeClass: Record<string, string> = {
  Gold: 'bg-[#C49A2A]/15 text-[#C49A2A] border-[#C49A2A]/30',
  Silver: 'bg-[#7A8599]/15 text-[#7A8599] border-[#7A8599]/30',
  Bronze: 'bg-[#9C6B3A]/15 text-[#9C6B3A] border-[#9C6B3A]/30',
};

const levelBadgeClass: Record<string, string> = {
  Platinum: 'bg-[#8B5FBF]/15 text-[#8B5FBF] border-[#8B5FBF]/30',
  Gold: 'bg-[#C49A2A]/15 text-[#C49A2A] border-[#C49A2A]/30',
  Silver: 'bg-[#7A8599]/15 text-[#7A8599] border-[#7A8599]/30',
  Bronze: 'bg-[#9C6B3A]/15 text-[#9C6B3A] border-[#9C6B3A]/30',
};

const statusBadgeClass: Record<string, string> = {
  Active: 'bg-[#5E9A64]/15 text-[#5E9A64] border-[#5E9A64]/30',
  Inactive: 'bg-[#D45B5B]/15 text-[#D45B5B] border-[#D45B5B]/30',
  Suspended: 'bg-[#C49A2A]/15 text-[#C49A2A] border-[#C49A2A]/30',
};

const moduleStatusBadge: Record<string, string> = {
  Completed: 'bg-[#5E9A64]/15 text-[#5E9A64] border-[#5E9A64]/30',
  'In Progress': 'bg-[#C49A2A]/15 text-[#C49A2A] border-[#C49A2A]/30',
  'Not Started': 'bg-[#7A8599]/15 text-[#7A8599] border-[#7A8599]/30',
};

const actionDotColor: Record<string, string> = {
  'Completed module': 'bg-[#5E9A64]',
  'Passed assessment': 'bg-[#6BA5C4]',
  'Daily login': 'bg-[#7A8599]',
  'Submitted UGC reel': 'bg-[#8B5FBF]',
  'Watched video': 'bg-[#6BA5C4]',
  'Shared reel': 'bg-[#C49A2A]',
  'Viewed product': 'bg-[#7A8599]',
};

export default function Champions() {
  const { toast } = useToast();

  // Data state
  const [data, setData] = useState<Champion[]>(champions);

  // Filter state
  const [search, setSearch] = useState('');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterTier, setFilterTier] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterRisk, setFilterRisk] = useState(false);

  // Dialog state
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedChampion, setSelectedChampion] = useState<Champion | null>(null);
  const [adjustXpOpen, setAdjustXpOpen] = useState(false);
  const [adjustXpChampion, setAdjustXpChampion] = useState<Champion | null>(null);
  const [xpAmount, setXpAmount] = useState('');
  const [xpReason, setXpReason] = useState('');

  // Profile dialog XP adjustment
  const [profileXpAmount, setProfileXpAmount] = useState('');
  const [profileXpReason, setProfileXpReason] = useState('');

  // ---------- Computed values ----------
  const totalChampions = data.length;
  const activeChampions = data.filter((c) => c.status === 'Active').length;
  const atRiskChampions = data.filter((c) => c.riskFlag).length;
  const avgXP = Math.round(data.reduce((sum, c) => sum + c.xp, 0) / data.length);

  // ---------- Filtered data ----------
  const filtered = useMemo(() => {
    return data.filter((c) => {
      const matchSearch =
        search === '' ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase());
      const matchRegion = filterRegion === 'All' || c.region === filterRegion;
      const matchTier = filterTier === 'All' || c.dealerTier === filterTier;
      const matchStatus = filterStatus === 'All' || c.status === filterStatus;
      const matchRisk = !filterRisk || c.riskFlag;
      return matchSearch && matchRegion && matchTier && matchStatus && matchRisk;
    });
  }, [data, search, filterRegion, filterTier, filterStatus, filterRisk]);

  // ---------- Handlers ----------
  const openProfile = (champion: Champion) => {
    setSelectedChampion(champion);
    setProfileXpAmount('');
    setProfileXpReason('');
    setProfileOpen(true);
  };

  const openAdjustXp = (champion: Champion) => {
    setAdjustXpChampion(champion);
    setXpAmount('');
    setXpReason('');
    setAdjustXpOpen(true);
  };

  const handleAdjustXp = (isFromProfile = false) => {
    const champ = isFromProfile ? selectedChampion : adjustXpChampion;
    const amount = isFromProfile ? profileXpAmount : xpAmount;
    const reason = isFromProfile ? profileXpReason : xpReason;

    if (!champ || !amount || !reason.trim()) {
      toast({
        title: 'Missing fields',
        description: 'Please provide an XP amount and a mandatory reason.',
        variant: 'destructive',
      });
      return;
    }

    const numAmount = parseInt(amount, 10);
    if (isNaN(numAmount) || numAmount === 0) {
      toast({
        title: 'Invalid amount',
        description: 'Please enter a valid non-zero XP amount.',
        variant: 'destructive',
      });
      return;
    }

    const newXP = champ.xp + numAmount;
    if (newXP < 0) {
      toast({
        title: 'Invalid adjustment',
        description: 'XP cannot go below 0.',
        variant: 'destructive',
      });
      return;
    }

    setData((prev) =>
      prev.map((c) => (c.id === champ.id ? { ...c, xp: newXP } : c))
    );

    if (isFromProfile && selectedChampion) {
      setSelectedChampion((prev) => (prev ? { ...prev, xp: newXP } : prev));
      setProfileXpAmount('');
      setProfileXpReason('');
    } else {
      setXpAmount('');
      setXpReason('');
      setAdjustXpOpen(false);
    }

    toast({
      title: 'XP Adjusted',
      description: `${numAmount > 0 ? '+' : ''}${numAmount} XP for ${champ.name}. Reason: ${reason}`,
    });
  };

  const handleToggleStatus = (champion: Champion, newStatus: 'Active' | 'Suspended') => {
    setData((prev) =>
      prev.map((c) => (c.id === champion.id ? { ...c, status: newStatus } : c))
    );
    if (selectedChampion?.id === champion.id) {
      setSelectedChampion((prev) => (prev ? { ...prev, status: newStatus } : prev));
    }
    toast({
      title: `Champion ${newStatus === 'Active' ? 'Activated' : 'Suspended'}`,
      description: `${champion.name} has been ${newStatus === 'Active' ? 'activated' : 'suspended'}.`,
    });
  };

  const handleResetPassword = (champion: Champion) => {
    toast({
      title: 'Password Reset',
      description: `Password reset link sent to ${champion.email}.`,
    });
  };

  const handleExportCSV = () => {
    const headers = [
      'Name', 'Email', 'Phone', 'Region', 'Role', 'Tier', 'Level', 'XP',
      'Modules Completed', 'Modules In Progress', 'Assessments Passed',
      'UGC Submitted', 'UGC Approved', 'Login Streak', 'Status', 'Risk Flag',
    ];
    const rows = filtered.map((c) => [
      c.name, c.email, c.phone, c.region, c.role, c.dealerTier, c.level,
      c.xp, c.modulesCompleted, c.modulesInProgress, c.assessmentsPassed,
      c.ugcSubmitted, c.ugcApproved, c.loginStreak, c.status, c.riskFlag ? 'Yes' : 'No',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'champions_export.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Export Complete', description: `${filtered.length} champions exported.` });
  };

  // ---------- Render ----------
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#1A2744]">Champions</h2>
          <p className="text-sm text-[#7A8599] mt-1">
            Manage champion profiles, track activity, and monitor performance.
          </p>
        </div>
        <Button
          onClick={handleExportCSV}
          className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9 text-xs gap-1.5 shrink-0"
        >
          <Download className="w-3.5 h-3.5" /> Export CSV
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Champions', value: totalChampions, icon: Users, color: '#1A2744' },
          { label: 'Active Champions', value: activeChampions, icon: UserCheck, color: '#5E9A64' },
          { label: 'At Risk', value: atRiskChampions, icon: AlertTriangle, color: '#D45B5B' },
          { label: 'Avg XP', value: avgXP.toLocaleString(), icon: Zap, color: '#6BA5C4' },
        ].map((stat) => (
          <Card key={stat.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-4.5 h-4.5" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#1A2744]">{stat.value}</p>
                  <p className="text-[10px] text-[#7A8599]">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter Bar */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 h-9 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
              />
            </div>

            {/* Region */}
            <Select value={filterRegion} onValueChange={setFilterRegion}>
              <SelectTrigger className="w-[130px] h-9 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                <SelectItem value="All">All Regions</SelectItem>
                {regionOptions.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Tier */}
            <Select value={filterTier} onValueChange={setFilterTier}>
              <SelectTrigger className="w-[130px] h-9 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                <SelectValue placeholder="Tier" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                <SelectItem value="All">All Tiers</SelectItem>
                {tierOptions.filter((t) => t !== 'All').map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status */}
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[130px] h-9 bg-white border-[#E8E0D4] rounded-[10px] text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>

            {/* Risk Toggle */}
            <div className="flex items-center gap-2">
              <Label className="text-xs text-[#7A8599] whitespace-nowrap">Risk Only</Label>
              <Switch
                checked={filterRisk}
                onCheckedChange={setFilterRisk}
                className="data-[state=checked]:bg-[#D45B5B]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Champions Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region / Role</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tier</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Level</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">XP</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Modules</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Streak</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Risk</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors cursor-pointer"
                    onClick={() => openProfile(c)}
                  >
                    {/* Avatar + Name/Email */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-semibold">
                            {c.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-[#1A2744] text-xs">{c.name}</p>
                          <p className="text-[10px] text-[#7A8599]">{c.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Region + Role */}
                    <td className="py-3 px-4">
                      <p className="text-xs text-[#1A2744] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#7A8599]" /> {c.region}
                      </p>
                      <p className="text-[10px] text-[#7A8599]">{c.role}</p>
                    </td>

                    {/* Tier Badge */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${tierBadgeClass[c.dealerTier]}`}>
                        {c.dealerTier}
                      </span>
                    </td>

                    {/* Level Badge */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${levelBadgeClass[c.level]}`}>
                        {c.level}
                      </span>
                    </td>

                    {/* XP */}
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 text-xs text-[#1A2744] font-semibold">
                        <Zap className="w-3 h-3 text-[#6BA5C4]" /> {c.xp.toLocaleString()}
                      </span>
                    </td>

                    {/* Modules */}
                    <td className="py-3 px-4">
                      <p className="text-xs text-[#1A2744]">
                        <span className="text-[#5E9A64] font-semibold">{c.modulesCompleted}</span>
                        <span className="text-[#7A8599]"> / </span>
                        <span className="text-[#C49A2A] font-semibold">{c.modulesInProgress}</span>
                      </p>
                      <p className="text-[10px] text-[#7A8599]">done / in prog</p>
                    </td>

                    {/* Login Streak */}
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 text-xs text-[#1A2744]">
                        {c.loginStreak > 7 && <Flame className="w-3.5 h-3.5 text-[#D45B5B]" />}
                        {c.loginStreak > 0 ? `${c.loginStreak}d` : '-'}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusBadgeClass[c.status]}`}>
                        {c.status}
                      </span>
                    </td>

                    {/* Risk Flag */}
                    <td className="py-3 px-4">
                      {c.riskFlag ? (
                        <AlertTriangle className="w-4 h-4 text-[#D45B5B]" />
                      ) : (
                        <span className="text-[#7A8599] text-xs">-</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-7 w-7 p-0 hover:bg-[#F5EFE3] rounded-[8px]">
                            <MoreHorizontal className="w-4 h-4 text-[#7A8599]" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-white border-[#E8E0D4] rounded-[10px] shadow-lg" align="end">
                          <DropdownMenuItem onClick={() => openProfile(c)} className="text-xs gap-2 cursor-pointer">
                            <Eye className="w-3.5 h-3.5" /> View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openAdjustXp(c)} className="text-xs gap-2 cursor-pointer">
                            <TrendingUp className="w-3.5 h-3.5" /> Adjust XP
                          </DropdownMenuItem>
                          {c.status === 'Active' ? (
                            <DropdownMenuItem onClick={() => handleToggleStatus(c, 'Suspended')} className="text-xs gap-2 cursor-pointer text-[#D45B5B] focus:text-[#D45B5B]">
                              <ShieldBan className="w-3.5 h-3.5" /> Suspend
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => handleToggleStatus(c, 'Active')} className="text-xs gap-2 cursor-pointer text-[#5E9A64] focus:text-[#5E9A64]">
                              <ShieldCheck className="w-3.5 h-3.5" /> Activate
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-[#7A8599] text-sm">
                      No champions match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* ========== Champion Profile Dialog ========== */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] text-lg">Champion Profile</DialogTitle>
          </DialogHeader>
          {selectedChampion && (
            <ScrollArea className="max-h-[75vh] pr-2">
              <div className="space-y-5 pb-4">
                {/* Profile Header */}
                <div className="bg-[#F5EFE3] rounded-[14px] p-5">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-14 h-14">
                      <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-lg font-bold">
                        {selectedChampion.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-[#1A2744] text-base">{selectedChampion.name}</h3>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusBadgeClass[selectedChampion.status]}`}>
                          {selectedChampion.status}
                        </span>
                        {selectedChampion.riskFlag && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#D45B5B]/15 text-[#D45B5B] border border-[#D45B5B]/30">
                            <AlertTriangle className="w-3 h-3" /> At Risk
                          </span>
                        )}
                      </div>
                      <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Mail className="w-3 h-3" /> {selectedChampion.email}
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Phone className="w-3 h-3" /> {selectedChampion.phone}
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <MapPin className="w-3 h-3" /> {selectedChampion.region} &bull; {selectedChampion.role}
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Award className="w-3 h-3" /> Tier:
                          <span className={`inline-flex items-center px-1.5 py-0 rounded-full text-[10px] font-semibold border ${tierBadgeClass[selectedChampion.dealerTier]}`}>
                            {selectedChampion.dealerTier}
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Zap className="w-3 h-3" /> Level:
                          <span className={`inline-flex items-center px-1.5 py-0 rounded-full text-[10px] font-semibold border ${levelBadgeClass[selectedChampion.level]}`}>
                            {selectedChampion.level}
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Calendar className="w-3 h-3" /> Joined: {selectedChampion.joinDate}
                        </span>
                        <span className="flex items-center gap-1.5 text-[#7A8599]">
                          <Clock className="w-3 h-3" /> Last Active: {selectedChampion.lastActive}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {[
                    { label: 'Total XP', value: selectedChampion.xp.toLocaleString(), color: '#6BA5C4' },
                    { label: 'This Month XP', value: selectedChampion.totalXPThisMonth.toLocaleString(), color: '#5E9A64' },
                    { label: 'Modules Done', value: selectedChampion.modulesCompleted, color: '#5E9A64' },
                    { label: 'Assessments', value: selectedChampion.assessmentsPassed, color: '#6BA5C4' },
                    { label: 'UGC (Sub/App)', value: `${selectedChampion.ugcSubmitted}/${selectedChampion.ugcApproved}`, color: '#8B5FBF' },
                    { label: 'Login Streak', value: `${selectedChampion.loginStreak}d`, color: selectedChampion.loginStreak > 7 ? '#D45B5B' : '#C49A2A' },
                  ].map((metric) => (
                    <Card key={metric.label} className="bg-white border-[#E8E0D4] rounded-xl shadow-sm">
                      <CardContent className="p-3 text-center">
                        <p className="text-lg font-bold" style={{ color: metric.color }}>{metric.value}</p>
                        <p className="text-[10px] text-[#7A8599] mt-0.5">{metric.label}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* XP Trend Chart */}
                <Card className="bg-white border-[#E8E0D4] rounded-xl shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="text-sm font-semibold text-[#1A2744] mb-3 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#6BA5C4]" /> Weekly XP Trend
                    </h4>
                    <ChartContainer config={lineChartConfig} className="h-[200px] w-full">
                      <LineChart data={championXPWeekly} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                        <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#7A8599' }} axisLine={{ stroke: '#E8E0D4' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#7A8599' }} axisLine={{ stroke: '#E8E0D4' }} />
                        <RechartsTooltip
                          contentStyle={{
                            backgroundColor: '#FFF8ED',
                            border: '1px solid #E8E0D4',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="xp"
                          stroke="var(--color-xp)"
                          strokeWidth={2.5}
                          dot={{ fill: 'var(--color-xp)', r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Module Progress */}
                <Card className="bg-white border-[#E8E0D4] rounded-xl shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="text-sm font-semibold text-[#1A2744] mb-3 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#5E9A64]" /> Module Progress
                    </h4>
                    <div className="space-y-3">
                      {championModuleProgress.map((mod) => (
                        <div key={mod.module} className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-[#1A2744] font-medium">{mod.module}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-[#7A8599]">{mod.progress}%</span>
                              <span className={`inline-flex items-center px-1.5 py-0 rounded-full text-[9px] font-semibold border ${moduleStatusBadge[mod.status]}`}>
                                {mod.status === 'Completed' && <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" />}
                                {mod.status === 'In Progress' && <PlayCircle className="w-2.5 h-2.5 mr-0.5" />}
                                {mod.status === 'Not Started' && <CircleDot className="w-2.5 h-2.5 mr-0.5" />}
                                {mod.status}
                              </span>
                            </div>
                          </div>
                          <Progress
                            value={mod.progress}
                            className="h-2 bg-[#F5EFE3]"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Activity Timeline */}
                <Card className="bg-white border-[#E8E0D4] rounded-xl shadow-sm">
                  <CardContent className="p-4">
                    <h4 className="text-sm font-semibold text-[#1A2744] mb-3 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#C49A2A]" /> Activity Timeline
                    </h4>
                    <div className="space-y-5">
                      {championActivityTimeline.map((day) => (
                        <div key={day.date}>
                          <h5 className="text-xs font-semibold text-[#1A2744] mb-2 flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-[#7A8599]" /> {day.date}
                          </h5>
                          <div className="space-y-2 ml-3 border-l-2 border-[#E8E0D4] pl-4">
                            {day.activities.map((act, idx) => (
                              <div key={idx} className="relative flex items-start gap-2">
                                <div
                                  className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${actionDotColor[act.action] || 'bg-[#7A8599]'}`}
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[10px] text-[#7A8599]">{act.time}</span>
                                    <span className="text-xs text-[#1A2744] font-medium">{act.action}</span>
                                    <span className="text-xs text-[#7A8599]">&mdash; {act.target}</span>
                                    {act.xp > 0 && (
                                      <span className="inline-flex items-center text-[10px] font-semibold text-[#6BA5C4] bg-[#6BA5C4]/10 px-1.5 py-0 rounded-full">
                                        <Zap className="w-2.5 h-2.5 mr-0.5" />+{act.xp} XP
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Separator className="bg-[#E8E0D4]" />

                {/* XP Adjustment Section */}
                <Card className="bg-[#FDE8E8]/30 border-[#D45B5B]/20 rounded-xl">
                  <CardContent className="p-4">
                    <h4 className="text-sm font-semibold text-[#1A2744] mb-3 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#D45B5B]" /> XP Adjustment
                    </h4>
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-xs text-[#1A2744] font-medium">XP Amount (+ or -)</Label>
                          <Input
                            type="number"
                            placeholder="e.g. +100 or -50"
                            value={profileXpAmount}
                            onChange={(e) => setProfileXpAmount(e.target.value)}
                            className="bg-white border-[#E8E0D4] rounded-[10px] h-9 text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs text-[#1A2744] font-medium">Reason (mandatory)</Label>
                          <Input
                            placeholder="Enter reason for adjustment..."
                            value={profileXpReason}
                            onChange={(e) => setProfileXpReason(e.target.value)}
                            className="bg-white border-[#E8E0D4] rounded-[10px] h-9 text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[10px] text-[#D45B5B] flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> All XP adjustments are audit-logged
                        </p>
                        <Button
                          onClick={() => handleAdjustXp(true)}
                          className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px] h-8 text-xs gap-1.5"
                        >
                          <TrendingUp className="w-3.5 h-3.5" /> Adjust XP
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Separator className="bg-[#E8E0D4]" />

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  {selectedChampion.status === 'Active' ? (
                    <Button
                      onClick={() => handleToggleStatus(selectedChampion, 'Suspended')}
                      variant="outline"
                      className="border-[#D45B5B] text-[#D45B5B] hover:bg-[#FDE8E8] rounded-[10px] h-9 text-xs gap-1.5"
                    >
                      <ShieldBan className="w-3.5 h-3.5" /> Suspend Champion
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleToggleStatus(selectedChampion, 'Active')}
                      variant="outline"
                      className="border-[#5E9A64] text-[#5E9A64] hover:bg-[#E6F2E8] rounded-[10px] h-9 text-xs gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Activate Champion
                    </Button>
                  )}
                  <Button
                    onClick={() => handleResetPassword(selectedChampion)}
                    variant="outline"
                    className="border-[#6BA5C4] text-[#6BA5C4] hover:bg-[#E1EFF6] rounded-[10px] h-9 text-xs gap-1.5"
                  >
                    <KeyRound className="w-3.5 h-3.5" /> Reset Password
                  </Button>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== Adjust XP Dialog ========== */}
      <Dialog open={adjustXpOpen} onOpenChange={setAdjustXpOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] text-lg">Adjust XP</DialogTitle>
            <DialogDescription className="text-[#7A8599] text-sm">
              Adjust experience points for a champion.
            </DialogDescription>
          </DialogHeader>
          {adjustXpChampion && (
            <div className="space-y-4 py-2">
              {/* Champion Info */}
              <div className="bg-[#F5EFE3] rounded-[10px] p-3 flex items-center gap-3">
                <Avatar className="w-9 h-9">
                  <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[11px] font-semibold">
                    {adjustXpChampion.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-[#1A2744] text-sm">{adjustXpChampion.name}</p>
                  <p className="text-[10px] text-[#7A8599]">
                    Current XP: <span className="font-semibold text-[#6BA5C4]">{adjustXpChampion.xp.toLocaleString()}</span>
                  </p>
                </div>
              </div>

              {/* Amount Input */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Amount (+ or -)</Label>
                <Input
                  type="number"
                  placeholder="e.g. +100 or -50"
                  value={xpAmount}
                  onChange={(e) => setXpAmount(e.target.value)}
                  className="bg-white border-[#E8E0D4] rounded-[10px] h-9 text-sm"
                />
              </div>

              {/* Reason Textarea */}
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">
                  Reason <span className="text-[#D45B5B]">*</span>
                </Label>
                <Textarea
                  value={xpReason}
                  onChange={(e) => setXpReason(e.target.value)}
                  placeholder="Provide a mandatory reason for this XP adjustment..."
                  className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[80px] text-sm"
                />
              </div>

              {/* Warning */}
              <p className="text-[10px] text-[#D45B5B] flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> All XP adjustments are audit-logged
              </p>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setAdjustXpOpen(false)}
              className="border-[#E8E0D4] rounded-[10px]"
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleAdjustXp(false)}
              className="bg-[#6BA5C4] hover:bg-[#4A8AA8] text-white rounded-[10px] gap-1.5"
            >
              <TrendingUp className="w-3.5 h-3.5" /> Confirm Adjustment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
