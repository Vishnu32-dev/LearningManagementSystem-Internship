'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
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
  ScrollText,
  FileText,
  CheckCircle2,
  XCircle,
  Settings2,
  Shield,
  Monitor,
  Zap,
  Clock,
  Bell,
  Globe,
  Video,
  TrendingDown,
  Trophy,
  Timer,
} from 'lucide-react';
import {
  globalConfig,
  type GlobalConfig,
  governanceRules,
  auditLog,
  type AuditLogEntry,
} from './data';

const actionFilterOptions = [
  'All',
  'Published',
  'Approved',
  'Rejected',
  'Created',
  'Updated',
  'Archived',
  'Auto-Publish',
  'Auto-Expire',
  'XP Adjust',
  'Role Change',
  'Added',
];

const getActionBadgeStyle = (action: string) => {
  switch (action) {
    case 'Published': return 'bg-[#E6F2E8] text-[#5E9A64]';
    case 'Approved': return 'bg-[#E6F2E8] text-[#5E9A64]';
    case 'Rejected': return 'bg-[#FDE8E8] text-[#D45B5B]';
    case 'Created': return 'bg-[#E1EFF6] text-[#6BA5C4]';
    case 'Updated': return 'bg-[#E1EFF6] text-[#6BA5C4]';
    case 'Archived': return 'bg-[#E8E0D4] text-[#7A8599]';
    case 'Auto-Publish': return 'bg-[#F5EFE3] text-[#C49A2A]';
    case 'Auto-Expire': return 'bg-[#F5EFE3] text-[#C49A2A]';
    case 'XP Adjust': return 'bg-[#E6F2E8] text-[#5E9A64]';
    case 'Role Change': return 'bg-[#E1EFF6] text-[#6BA5C4]';
    case 'Added': return 'bg-[#E1EFF6] text-[#6BA5C4]';
    default: return 'bg-[#F5EFE3] text-[#7A8599]';
  }
};

export default function Settings() {
  const { toast } = useToast();
  const [auditSearch, setAuditSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('All');
  const [governanceData, setGovernanceData] = useState(governanceRules);
  const [config, setConfig] = useState<GlobalConfig>({ ...globalConfig });

  const filteredAudit = auditLog.filter((entry) => {
    const matchesSearch =
      entry.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
      entry.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
      entry.target.toLowerCase().includes(auditSearch.toLowerCase()) ||
      entry.details.toLowerCase().includes(auditSearch.toLowerCase()) ||
      entry.ipAddress.toLowerCase().includes(auditSearch.toLowerCase());
    const matchesAction = actionFilter === 'All' || entry.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  const toggleGovernance = (id: number) => {
    setGovernanceData(governanceData.map((r) => r.id === id ? { ...r, active: !r.active } : r));
    toast({ title: 'Governance rule updated' });
  };

  const updateConfig = (key: keyof GlobalConfig, value: boolean | string | number) => {
    setConfig({ ...config, [key]: value });
    toast({ title: 'Configuration updated', description: `${key} has been updated.` });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Settings</h2>
        <p className="text-sm text-[#7A8599] mt-1">Super admin configuration, governance rules, and audit trail.</p>
      </div>

      {/* ==================== GLOBAL CONFIGURATION ==================== */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-[#5E9A64]" />
            <CardTitle className="text-base font-semibold text-[#1A2744]">Global Configuration</CardTitle>
          </div>
          <p className="text-xs text-[#7A8599]">Platform-wide settings and feature controls. Super Admin only.</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {/* Maintenance Mode */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Monitor className="w-4 h-4 text-[#D45B5B]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Maintenance Mode</Label>
                <p className="text-[10px] text-[#7A8599]">Temporarily disable platform access for all users</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {config.maintenanceMode && (
                  <Input
                    value={config.maintenanceMessage}
                    onChange={(e) => setConfig({ ...config, maintenanceMessage: e.target.value })}
                    placeholder="Maintenance message..."
                    className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-56 text-xs"
                  />
                )}
                <Switch
                  checked={config.maintenanceMode}
                  onCheckedChange={(checked) => updateConfig('maintenanceMode', checked)}
                />
              </div>
            </div>

            {/* XP Freeze Mode */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Zap className="w-4 h-4 text-[#C49A2A]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">XP Freeze Mode</Label>
                <p className="text-[10px] text-[#7A8599]">Pause all XP accrual across the platform</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {config.xpFreezeMode && (
                  <Input
                    value={config.xpFreezeReason}
                    onChange={(e) => setConfig({ ...config, xpFreezeReason: e.target.value })}
                    placeholder="Freeze reason..."
                    className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-56 text-xs"
                  />
                )}
                <Switch
                  checked={config.xpFreezeMode}
                  onCheckedChange={(checked) => updateConfig('xpFreezeMode', checked)}
                />
              </div>
            </div>

            {/* UGC Submission Pause */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Video className="w-4 h-4 text-[#6BA5C4]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">UGC Submission Pause</Label>
                <p className="text-[10px] text-[#7A8599]">Temporarily stop all UGC reel submissions</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {config.ugcSubmissionPause && (
                  <Input
                    value={config.ugcPauseMessage}
                    onChange={(e) => setConfig({ ...config, ugcPauseMessage: e.target.value })}
                    placeholder="Pause message..."
                    className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-56 text-xs"
                  />
                )}
                <Switch
                  checked={config.ugcSubmissionPause}
                  onCheckedChange={(checked) => updateConfig('ugcSubmissionPause', checked)}
                />
              </div>
            </div>

            {/* Default Language */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Globe className="w-4 h-4 text-[#5E9A64]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Default Language</Label>
                <p className="text-[10px] text-[#7A8599]">Platform default language for new users</p>
              </div>
              <div className="shrink-0">
                <Select value={config.defaultLanguage} onValueChange={(v) => updateConfig('defaultLanguage', v)}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-40 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectItem value="English" className="text-xs">English</SelectItem>
                    <SelectItem value="Hindi" className="text-xs">Hindi</SelectItem>
                    <SelectItem value="Tamil" className="text-xs">Tamil</SelectItem>
                    <SelectItem value="Telugu" className="text-xs">Telugu</SelectItem>
                    <SelectItem value="Marathi" className="text-xs">Marathi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Content Watermark */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Shield className="w-4 h-4 text-[#8B5FBF]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Content Watermark</Label>
                <p className="text-[10px] text-[#7A8599]">Apply watermark to all video and image content</p>
              </div>
              <Switch
                checked={config.contentWatermark}
                onCheckedChange={(checked) => updateConfig('contentWatermark', checked)}
              />
            </div>

            {/* Max Video Duration */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Clock className="w-4 h-4 text-[#D45B5B]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Max Video Duration</Label>
                <p className="text-[10px] text-[#7A8599]">Maximum allowed video length in minutes</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Input
                  type="number"
                  min={1}
                  max={60}
                  value={config.maxVideoDuration}
                  onChange={(e) => updateConfig('maxVideoDuration', parseInt(e.target.value) || 10)}
                  className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-20 text-xs text-center"
                />
                <span className="text-xs text-[#7A8599]">min</span>
              </div>
            </div>

            {/* Min Video Resolution */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Monitor className="w-4 h-4 text-[#6BA5C4]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Min Video Resolution</Label>
                <p className="text-[10px] text-[#7A8599]">Minimum acceptable video quality for uploads</p>
              </div>
              <div className="shrink-0">
                <Select value={config.minVideoResolution} onValueChange={(v) => updateConfig('minVideoResolution', v)}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-32 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectItem value="360p" className="text-xs">360p</SelectItem>
                    <SelectItem value="480p" className="text-xs">480p</SelectItem>
                    <SelectItem value="720p" className="text-xs">720p</SelectItem>
                    <SelectItem value="1080p" className="text-xs">1080p</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* XP Decay Rule */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <TrendingDown className="w-4 h-4 text-[#D45B5B]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">XP Decay Rule</Label>
                <p className="text-[10px] text-[#7A8599]">Automatically decay inactive champion XP</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {config.xpDecayRule && (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min={1}
                      max={50}
                      value={config.xpDecayPercent}
                      onChange={(e) => setConfig({ ...config, xpDecayPercent: parseInt(e.target.value) || 5 })}
                      className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-16 text-xs text-center"
                    />
                    <span className="text-xs text-[#7A8599]">%/month</span>
                  </div>
                )}
                <Switch
                  checked={config.xpDecayRule}
                  onCheckedChange={(checked) => updateConfig('xpDecayRule', checked)}
                />
              </div>
            </div>

            {/* Leaderboard Reset Cycle */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Trophy className="w-4 h-4 text-[#C49A2A]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Leaderboard Reset Cycle</Label>
                <p className="text-[10px] text-[#7A8599]">How often the leaderboard resets rankings</p>
              </div>
              <div className="shrink-0">
                <Select value={config.leaderboardResetCycle} onValueChange={(v) => updateConfig('leaderboardResetCycle', v)}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-36 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    <SelectItem value="Weekly" className="text-xs">Weekly</SelectItem>
                    <SelectItem value="Monthly" className="text-xs">Monthly</SelectItem>
                    <SelectItem value="Quarterly" className="text-xs">Quarterly</SelectItem>
                    <SelectItem value="Never" className="text-xs">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Max Notifications Per Day */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-[#E8E0D4]/50">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Bell className="w-4 h-4 text-[#6BA5C4]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Max Notifications Per Day</Label>
                <p className="text-[10px] text-[#7A8599]">Maximum push notifications per champion per day</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={config.maxNotificationsPerDay}
                  onChange={(e) => updateConfig('maxNotificationsPerDay', parseInt(e.target.value) || 5)}
                  className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-20 text-xs text-center"
                />
              </div>
            </div>

            {/* Session Timeout */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4">
              <div className="flex items-center gap-2 shrink-0 w-8">
                <Timer className="w-4 h-4 text-[#7A8599]" />
              </div>
              <div className="flex-1 min-w-0">
                <Label className="text-sm font-medium text-[#1A2744]">Session Timeout Minutes</Label>
                <p className="text-[10px] text-[#7A8599]">Auto-logout after inactivity (in minutes)</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Input
                  type="number"
                  min={5}
                  max={120}
                  value={config.sessionTimeoutMinutes}
                  onChange={(e) => updateConfig('sessionTimeoutMinutes', parseInt(e.target.value) || 30)}
                  className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-20 text-xs text-center"
                />
                <span className="text-xs text-[#7A8599]">min</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E8E0D4]/50 flex justify-end">
            <Button
              onClick={() => toast({ title: 'Configuration Saved', description: 'All changes have been saved successfully.' })}
              className="bg-[#5E9A64] hover:bg-[#4E8A54] text-white rounded-[10px]"
            >
              Save Configuration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ==================== GOVERNANCE RULES ==================== */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-[#C49A2A]" />
            <CardTitle className="text-base font-semibold text-[#1A2744]">Governance Rules</CardTitle>
          </div>
          <p className="text-xs text-[#7A8599]">Platform rules and compliance requirements.</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {governanceData.map((rule) => (
              <div
                key={rule.id}
                className={`flex items-center gap-3 p-3 rounded-[10px] transition-colors ${
                  rule.active ? 'bg-[#F5EFE3]' : 'bg-[#F5EFE3]/50 opacity-60'
                }`}
              >
                <div className="shrink-0">
                  {rule.active ? (
                    <CheckCircle2 className="w-5 h-5 text-[#5E9A64]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#7A8599]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A2744]">{rule.rule}</p>
                  <span className="px-1.5 py-0.5 bg-white rounded text-[10px] text-[#7A8599] border border-[#E8E0D4]">
                    {rule.category}
                  </span>
                </div>
                <Switch
                  checked={rule.active}
                  onCheckedChange={() => toggleGovernance(rule.id)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ==================== AUDIT TRAIL ==================== */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#6BA5C4]" />
              <CardTitle className="text-base font-semibold text-[#1A2744]">Audit Trail</CardTitle>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search audit log..."
                  value={auditSearch}
                  onChange={(e) => setAuditSearch(e.target.value)}
                  className="pl-8 h-8 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-xs"
                />
              </div>
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px] h-8 w-36 text-xs">
                  <SelectValue placeholder="Filter action" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                  {actionFilterOptions.map((opt) => (
                    <SelectItem key={opt} value={opt} className="text-xs">{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Timestamp</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">User</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Action</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Details</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {filteredAudit.map((entry) => {
                  const isSystem = entry.user === 'System';
                  return (
                    <tr key={entry.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                      <td className="py-3 px-3 text-[#7A8599] text-xs whitespace-nowrap">{entry.timestamp}</td>
                      <td className="py-3 px-3 text-xs">
                        {isSystem ? (
                          <Badge className="bg-[#F5EFE3] text-[#C49A2A] text-[10px] rounded-full border border-[#C49A2A]/20">
                            <Settings2 className="w-3 h-3 mr-1" />System
                          </Badge>
                        ) : (
                          <span className="font-medium text-[#1A2744]">{entry.user}</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${getActionBadgeStyle(entry.action)}`}>
                          {entry.action}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#1A2744] text-xs max-w-[200px] truncate">{entry.target}</td>
                      <td className="py-3 px-3 text-[#7A8599] text-xs max-w-[250px] truncate">{entry.details}</td>
                      <td className="py-3 px-3">
                        <span className={`text-[10px] font-mono ${isSystem ? 'text-[#C49A2A]' : 'text-[#7A8599]'}`}>
                          {entry.ipAddress}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {filteredAudit.length === 0 && (
                  <tr><td colSpan={6} className="py-8 text-center text-[#7A8599]">No audit entries found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
