// ============================================================
// Mock Data for Sleepwell Champion LMS Admin Dashboard
// Comprehensive Super Admin Portal — Blueprint v2.0
// ============================================================

// ---------- Dashboard Overview ----------
export const dashboardMetrics = {
  totalChampions: 2847,
  activeModules: 42,
  completionRate: 73.5,
  avgXP: 1240,
  reelsPublished: 186,
  ugcPending: 34,
  videosProcessing: 5,
  scheduledItems: 18,
  liveChampions: 142,
  failedSchedulers: 2,
};

export const weeklyModulesCompleted = [
  { week: "Week 1", completed: 120 },
  { week: "Week 2", completed: 145 },
  { week: "Week 3", completed: 132 },
  { week: "Week 4", completed: 168 },
  { week: "Week 5", completed: 155 },
  { week: "Week 6", completed: 190 },
  { week: "Week 7", completed: 175 },
  { week: "Week 8", completed: 210 },
];

export const dailyActiveUsers = [
  { day: "Mon", users: 420 },
  { day: "Tue", users: 510 },
  { day: "Wed", users: 480 },
  { day: "Thu", users: 560 },
  { day: "Fri", users: 530 },
  { day: "Sat", users: 340 },
  { day: "Sun", users: 280 },
];

export const contentStatusBreakdown = [
  { name: "Published", value: 128, fill: "#5E9A64" },
  { name: "Draft", value: 45, fill: "#7A8599" },
  { name: "Scheduled", value: 18, fill: "#6BA5C4" },
  { name: "In Review", value: 22, fill: "#C49A2A" },
  { name: "Archived", value: 18, fill: "#E8E0D4" },
];

export const recentActivity = [
  { id: 1, user: "Priya Sharma", action: "completed module", target: "Mattress 101 - Basics", time: "2 min ago", avatar: "PS", type: "learning" as const },
  { id: 2, user: "Rahul Verma", action: "submitted reel for", target: "Orthopedic Pro Series", time: "15 min ago", avatar: "RV", type: "ugc" as const },
  { id: 3, user: "Anita Desai", action: "earned badge", target: "Product Expert Gold", time: "1 hr ago", avatar: "AD", type: "reward" as const },
  { id: 4, user: "Vikram Singh", action: "passed assessment", target: "Sleep Science Quiz", time: "2 hrs ago", avatar: "VS", type: "assessment" as const },
  { id: 5, user: "Meera Patel", action: "published reel", target: "Latex Plus Features", time: "3 hrs ago", avatar: "MP", type: "reel" as const },
  { id: 6, user: "Arjun Kumar", action: "completed module", target: "Customer Handling", time: "4 hrs ago", avatar: "AK", type: "learning" as const },
  { id: 7, user: "Sneha Reddy", action: "achieved", target: "Top Performer - Week 8", time: "5 hrs ago", avatar: "SR", type: "reward" as const },
  { id: 8, user: "Deepak Joshi", action: "submitted UGC for", target: "Spring Mattress Range", time: "6 hrs ago", avatar: "DJ", type: "ugc" as const },
];

export const schedulerStatus = [
  { id: 1, item: "Ortho Pro Launch Training", type: "Module", scheduledAt: "2026-06-05 09:00 AM", action: "Publish", status: "Pending" as const },
  { id: 2, item: "Summer Sale Reel", type: "Reel", scheduledAt: "2026-06-10 10:00 AM", action: "Publish", status: "Pending" as const },
  { id: 3, item: "Warranty Policy Update", type: "Recommendation", scheduledAt: "2026-06-15 08:00 AM", action: "Publish", status: "Pending" as const },
  { id: 4, item: "Price Revision Video", type: "Urgent Video", scheduledAt: "2026-06-05 06:00 AM", action: "Expire", status: "Pending" as const },
  { id: 5, item: "Old Campaign Module", type: "Module", scheduledAt: "2026-06-01 11:59 PM", action: "Archive", status: "Missed" as const },
];

// ---------- Target Segment Type ----------
export type TargetSegment = {
  regions: string[];
  tiers: string[];
  roles: string[];
  languages: string[];
  experienceLevel: string[];
};

export const regionOptions = ["North", "South", "East", "West", "All India"];
export const tierOptions = ["Gold", "Silver", "Bronze", "All"];
export const roleOptions = ["Sales Rep", "Dealer", "Distributor", "Field Manager"];
export const languageOptions = ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi"];
export const experienceOptions = ["New (0-3 months)", "Mid (3-12 months)", "Veteran (1+ year)"];

// ---------- Home Management ----------
export type Recommendation = {
  id: number;
  title: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  targetGroup: string;
  targetSegment: TargetSegment;
  scheduledDate: string;
  expiry: string;
  status: "Active" | "Scheduled" | "Expired" | "Draft";
  ctaLabel: string;
  linkedContent: string;
  bannerImage: string;
};

export const recommendations: Recommendation[] = [
  { id: 1, title: "New Ortho Pro Launch Training", category: "Product Training", priority: "High", targetGroup: "All Champions", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, scheduledDate: "2026-06-05", expiry: "2026-07-05", status: "Active", ctaLabel: "Watch Now", linkedContent: "Orthopedic Mattress Deep Dive", bannerImage: "" },
  { id: 2, title: "Summer Sale Pitch Tips", category: "Sales Strategy", priority: "High", targetGroup: "Tier 2+", targetSegment: { regions: ["North", "West"], tiers: ["Gold", "Silver"], roles: ["Sales Rep", "Dealer"], languages: ["Hindi", "English"], experienceLevel: ["Mid (3-12 months)", "Veteran (1+ year)"] }, scheduledDate: "2026-06-10", expiry: "2026-08-31", status: "Scheduled", ctaLabel: "Start Quiz", linkedContent: "Sales Pitch Workshop", bannerImage: "" },
  { id: 3, title: "Customer Objection Handling", category: "Soft Skills", priority: "Medium", targetGroup: "New Champions", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English", "Tamil"], experienceLevel: ["New (0-3 months)"] }, scheduledDate: "2026-06-01", expiry: "2026-06-30", status: "Active", ctaLabel: "Learn Now", linkedContent: "Customer Handling Masterclass", bannerImage: "" },
  { id: 4, title: "Warranty Policy Update", category: "Compliance", priority: "Low", targetGroup: "All Champions", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, scheduledDate: "2026-06-15", expiry: "2026-12-31", status: "Scheduled", ctaLabel: "Read Now", linkedContent: "Warranty & Returns Process", bannerImage: "" },
  { id: 5, title: "Festival Season Preparation", category: "Sales Strategy", priority: "Medium", targetGroup: "All Champions", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, scheduledDate: "2026-05-01", expiry: "2026-05-31", status: "Expired", ctaLabel: "Start Training", linkedContent: "Seasonal Campaign Training", bannerImage: "" },
  { id: 6, title: "Digital Catalog Walkthrough", category: "Product Training", priority: "Low", targetGroup: "New Champions", targetSegment: { regions: ["South"], tiers: ["Bronze"], roles: ["Sales Rep"], languages: ["Tamil", "Telugu"], experienceLevel: ["New (0-3 months)"] }, scheduledDate: "2026-06-20", expiry: "2026-09-20", status: "Draft", ctaLabel: "View Catalog", linkedContent: "Product Comparison Guide", bannerImage: "" },
];

export type UrgentVideo = {
  id: number;
  title: string;
  videoSource: string;
  urgencyLevel: "Critical" | "Important" | "Informational";
  pinStatus: boolean;
  scheduledVisibility: string;
  status: "Live" | "Scheduled" | "Expired";
  acknowledgeRequired: boolean;
  autoDismiss: boolean;
  autoDismissHours: number;
  notificationPush: boolean;
  targetSegment: TargetSegment;
};

export const urgentVideos: UrgentVideo[] = [
  { id: 1, title: "Product Recall: DreamLite Supreme", videoSource: "video-1", urgencyLevel: "Critical", pinStatus: true, scheduledVisibility: "2026-06-02 to 2026-06-09", status: "Live", acknowledgeRequired: true, autoDismiss: false, autoDismissHours: 0, notificationPush: true, targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] } },
  { id: 2, title: "Price Revision - Effective June 10", videoSource: "video-2", urgencyLevel: "Important", pinStatus: true, scheduledVisibility: "2026-06-05 to 2026-06-20", status: "Scheduled", acknowledgeRequired: true, autoDismiss: true, autoDismissHours: 48, notificationPush: true, targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] } },
  { id: 3, title: "New Store Opening Protocol", videoSource: "video-3", urgencyLevel: "Informational", pinStatus: false, scheduledVisibility: "2026-06-08 to 2026-07-08", status: "Scheduled", acknowledgeRequired: false, autoDismiss: true, autoDismissHours: 24, notificationPush: false, targetSegment: { regions: ["North"], tiers: ["Gold", "Silver"], roles: ["Dealer", "Distributor"], languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] } },
  { id: 4, title: "Quarterly Target Update Q3", videoSource: "video-4", urgencyLevel: "Important", pinStatus: true, scheduledVisibility: "2026-06-01 to 2026-06-30", status: "Live", acknowledgeRequired: true, autoDismiss: false, autoDismissHours: 0, notificationPush: true, targetSegment: { regions: ["All India"], tiers: ["Gold", "Silver"], roles: ["Sales Rep", "Field Manager"], languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] } },
  { id: 5, title: "Competitor Alert: Refresh Foam Launch", videoSource: "video-5", urgencyLevel: "Critical", pinStatus: false, scheduledVisibility: "2026-05-25 to 2026-06-05", status: "Expired", acknowledgeRequired: true, autoDismiss: false, autoDismissHours: 0, notificationPush: true, targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] } },
];

// ---------- Learning Modules ----------
export type LearningModule = {
  id: number;
  title: string;
  category: string;
  type: "Video" | "PDF" | "Quiz" | "Mixed";
  xpReward: number;
  status: "Draft" | "Review" | "Published" | "Scheduled" | "Archived";
  completionRate: number;
  description: string;
  scheduledAt: string;
  expiresAt: string;
  publishedAt: string;
  targetSegment: TargetSegment;
  mandatory: boolean;
  order: number;
  language: string[];
  videoId: number | null;
  quizId: number | null;
  version: number;
  thumbnailOverride: string;
};

export const learningModules: LearningModule[] = [
  { id: 1, title: "Mattress Fundamentals 101", category: "Product Knowledge", type: "Video", xpReward: 50, status: "Published", completionRate: 82, description: "Introduction to mattress types, materials, and construction.", scheduledAt: "", expiresAt: "", publishedAt: "2026-05-15", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, mandatory: false, order: 1, language: ["Hindi", "English"], videoId: 1, quizId: 1, version: 3, thumbnailOverride: "" },
  { id: 2, title: "Orthopedic Mattress Deep Dive", category: "Product Knowledge", type: "Mixed", xpReward: 100, status: "Published", completionRate: 68, description: "Comprehensive guide to orthopedic mattress features and benefits.", scheduledAt: "", expiresAt: "", publishedAt: "2026-05-20", targetSegment: { regions: ["All India"], tiers: ["Gold", "Silver"], roles: ["Sales Rep", "Dealer"], languages: ["Hindi", "English", "Tamil"], experienceLevel: [...experienceOptions] }, mandatory: true, order: 2, language: ["Hindi", "English", "Tamil"], videoId: 2, quizId: 2, version: 2, thumbnailOverride: "" },
  { id: 3, title: "Sleep Science Basics", category: "Science", type: "Video", xpReward: 75, status: "Published", completionRate: 74, description: "Understanding sleep cycles, ergonomics, and health benefits.", scheduledAt: "", expiresAt: "", publishedAt: "2026-05-18", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, mandatory: false, order: 3, language: ["English"], videoId: 3, quizId: 3, version: 1, thumbnailOverride: "" },
  { id: 4, title: "Customer Handling Masterclass", category: "Soft Skills", type: "Video", xpReward: 80, status: "Published", completionRate: 91, description: "Techniques for handling customer queries and objections.", scheduledAt: "", expiresAt: "", publishedAt: "2026-05-10", targetSegment: { regions: ["All India"], tiers: ["All"], roles: ["Sales Rep"], languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, mandatory: true, order: 4, language: ["Hindi", "English"], videoId: 4, quizId: 4, version: 4, thumbnailOverride: "" },
  { id: 5, title: "Sales Pitch Workshop", category: "Sales", type: "Quiz", xpReward: 120, status: "Review", completionRate: 0, description: "Interactive workshop on crafting effective sales pitches.", scheduledAt: "", expiresAt: "", publishedAt: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: ["Sales Rep", "Dealer"], languages: ["Hindi", "English"], experienceLevel: ["Mid (3-12 months)", "Veteran (1+ year)"] }, mandatory: false, order: 5, language: ["Hindi", "English"], videoId: null, quizId: 5, version: 1, thumbnailOverride: "" },
  { id: 6, title: "Product Comparison Guide", category: "Product Knowledge", type: "PDF", xpReward: 40, status: "Draft", completionRate: 0, description: "Detailed comparison of Sleepwell product ranges.", scheduledAt: "", expiresAt: "", publishedAt: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, mandatory: false, order: 6, language: ["English"], videoId: null, quizId: null, version: 1, thumbnailOverride: "" },
  { id: 7, title: "Warranty & Returns Process", category: "Compliance", type: "PDF", xpReward: 30, status: "Published", completionRate: 56, description: "Complete guide to warranty claims and return processing.", scheduledAt: "", expiresAt: "", publishedAt: "2026-04-20", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, mandatory: true, order: 7, language: ["Hindi", "English"], videoId: null, quizId: 7, version: 2, thumbnailOverride: "" },
  { id: 8, title: "Advanced Selling Techniques", category: "Sales", type: "Mixed", xpReward: 150, status: "Scheduled", completionRate: 0, description: "Advanced strategies for premium product selling.", scheduledAt: "2026-06-15 09:00", expiresAt: "2026-09-15", publishedAt: "", targetSegment: { regions: ["North", "West"], tiers: ["Gold"], roles: ["Sales Rep", "Field Manager"], languages: ["Hindi", "English"], experienceLevel: ["Veteran (1+ year)"] }, mandatory: false, order: 8, language: ["Hindi", "English"], videoId: 5, quizId: 8, version: 1, thumbnailOverride: "" },
  { id: 9, title: "Latex Technology Overview", category: "Product Knowledge", type: "Video", xpReward: 60, status: "Published", completionRate: 63, description: "Deep dive into latex mattress technology and benefits.", scheduledAt: "", expiresAt: "", publishedAt: "2026-05-22", targetSegment: { regions: ["South", "West"], tiers: ["Gold", "Silver"], roles: roleOptions, languages: ["English", "Tamil", "Hindi"], experienceLevel: [...experienceOptions] }, mandatory: false, order: 9, language: ["English", "Tamil", "Hindi"], videoId: 6, quizId: null, version: 1, thumbnailOverride: "" },
  { id: 10, title: "Seasonal Campaign Training", category: "Sales", type: "Mixed", xpReward: 90, status: "Archived", completionRate: 45, description: "Training for seasonal promotional campaigns.", scheduledAt: "", expiresAt: "", publishedAt: "2026-03-01", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, mandatory: false, order: 10, language: ["Hindi", "English"], videoId: null, quizId: null, version: 3, thumbnailOverride: "" },
];

export const moduleCategories = [
  "All", "Product Knowledge", "Science", "Soft Skills", "Sales", "Compliance"
];

// ---------- Video Library ----------
export type VideoAsset = {
  id: number;
  originalName: string;
  storagePath: string;
  cdnUrl: string;
  duration: number; // seconds
  resolution: string;
  aspectRatio: "16:9" | "9:16";
  codec: string;
  fileSizeMb: number;
  thumbnailUrl: string;
  language: string;
  uploadedAt: string;
  processedAt: string;
  status: "uploading" | "processing" | "ready" | "error";
  tags: string[];
  usageCount: number;
  fps: number;
  audioChannels: number;
  uploadedBy: string;
  source: "upload" | "library" | "ugc";
};

export const videoAssets: VideoAsset[] = [
  // 16:9 Landscape Videos (Learning Modules)
  { id: 1, originalName: "mattress-fundamentals-v3.mp4", storagePath: "/videos/mattress-fundamentals-v3.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/mattress-fundamentals.mp4", duration: 272, resolution: "1920x1080", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 48.3, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-10 3:42 PM", processedAt: "2026-05-10 3:44 PM", status: "ready", tags: ["mattress", "basics", "fundamentals"], usageCount: 2, fps: 30, audioChannels: 2, uploadedBy: "Admin Priya", source: "upload" },
  { id: 2, originalName: "ortho-pro-deep-dive.mp4", storagePath: "/videos/ortho-pro-deep-dive.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/ortho-pro-deep-dive.mp4", duration: 540, resolution: "1920x1080", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 102.5, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-12 10:15 AM", processedAt: "2026-05-12 10:19 AM", status: "ready", tags: ["ortho", "premium", "deep-dive"], usageCount: 3, fps: 30, audioChannels: 2, uploadedBy: "Admin Ravi", source: "upload" },
  { id: 3, originalName: "sleep-science-basics.mp4", storagePath: "/videos/sleep-science-basics.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/sleep-science-basics.mp4", duration: 360, resolution: "1280x720", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 35.8, thumbnailUrl: "", language: "English", uploadedAt: "2026-05-14 2:30 PM", processedAt: "2026-05-14 2:32 PM", status: "ready", tags: ["science", "sleep", "health"], usageCount: 1, fps: 24, audioChannels: 2, uploadedBy: "Admin Priya", source: "upload" },
  { id: 4, originalName: "customer-handling.mp4", storagePath: "/videos/customer-handling.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/customer-handling.mp4", duration: 420, resolution: "1920x1080", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 78.2, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-08 11:00 AM", processedAt: "2026-05-08 11:04 AM", status: "ready", tags: ["soft-skills", "customer", "handling"], usageCount: 2, fps: 30, audioChannels: 2, uploadedBy: "Admin Neha", source: "upload" },
  { id: 5, originalName: "advanced-selling.mp4", storagePath: "/videos/advanced-selling.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/advanced-selling.mp4", duration: 680, resolution: "1920x1080", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 135.7, thumbnailUrl: "", language: "English", uploadedAt: "2026-05-25 4:00 PM", processedAt: "2026-05-25 4:06 PM", status: "ready", tags: ["sales", "advanced", "premium"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Ravi", source: "upload" },
  { id: 6, originalName: "latex-technology-overview.mp4", storagePath: "/videos/latex-technology-overview.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/latex-technology.mp4", duration: 310, resolution: "1280x720", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 42.1, thumbnailUrl: "", language: "English", uploadedAt: "2026-05-20 9:30 AM", processedAt: "2026-05-20 9:33 AM", status: "ready", tags: ["latex", "technology", "natural"], usageCount: 1, fps: 24, audioChannels: 2, uploadedBy: "Admin Priya", source: "upload" },
  { id: 7, originalName: "product-recall-notice.mp4", storagePath: "/videos/product-recall-notice.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/product-recall.mp4", duration: 120, resolution: "1920x1080", aspectRatio: "16:9", codec: "H.264", fileSizeMb: 22.4, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-06-01 8:00 AM", processedAt: "2026-06-01 8:01 AM", status: "ready", tags: ["urgent", "recall", "critical"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Ravi", source: "upload" },
  { id: 8, originalName: "summer-reel-upload.mp4", storagePath: "/videos/summer-reel-upload.mp4", cdnUrl: "", duration: 0, resolution: "", aspectRatio: "9:16", codec: "", fileSizeMb: 56.2, thumbnailUrl: "", language: "", uploadedAt: "2026-06-02 5:00 PM", processedAt: "", status: "processing", tags: ["summer", "sale", "reel"], usageCount: 0, fps: 0, audioChannels: 0, uploadedBy: "Admin Neha", source: "upload" },
  { id: 9, originalName: "demo-corrupted-file.avi", storagePath: "/videos/demo-corrupted-file.avi", cdnUrl: "", duration: 0, resolution: "", aspectRatio: "16:9", codec: "", fileSizeMb: 28.9, thumbnailUrl: "", language: "", uploadedAt: "2026-06-01 3:00 PM", processedAt: "", status: "error", tags: ["demo", "test"], usageCount: 0, fps: 0, audioChannels: 0, uploadedBy: "Admin Amit", source: "upload" },
  // 9:16 Portrait Videos (Reels)
  { id: 10, originalName: "ortho-pro-reel-hindi.mp4", storagePath: "/videos/reels/ortho-pro-reel-hindi.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/ortho-pro-reel-hindi.mp4", duration: 45, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 12.5, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-28 1:00 PM", processedAt: "2026-05-28 1:01 PM", status: "ready", tags: ["ortho", "reel", "demo"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Ravi", source: "upload" },
  { id: 11, originalName: "latex-tips-reel-english.mp4", storagePath: "/videos/reels/latex-tips-reel-english.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/latex-tips-reel.mp4", duration: 30, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 8.2, thumbnailUrl: "", language: "English", uploadedAt: "2026-05-29 10:30 AM", processedAt: "2026-05-29 10:31 AM", status: "ready", tags: ["latex", "reel", "tips"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Priya", source: "upload" },
  { id: 12, originalName: "dreamlite-unboxing-reel.mp4", storagePath: "/videos/reels/dreamlite-unboxing-reel.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/dreamlite-unboxing.mp4", duration: 60, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 18.4, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-25 3:00 PM", processedAt: "2026-05-25 3:01 PM", status: "ready", tags: ["unboxing", "reel", "dreamlite"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Neha", source: "upload" },
  { id: 13, originalName: "summer-sale-reel.mp4", storagePath: "/videos/reels/summer-sale-reel.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/summer-sale.mp4", duration: 35, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 10.1, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-06-01 2:00 PM", processedAt: "2026-06-01 2:01 PM", status: "ready", tags: ["sale", "summer", "reel"], usageCount: 1, fps: 30, audioChannels: 2, uploadedBy: "Admin Neha", source: "upload" },
  { id: 14, originalName: "spine-guard-quick-demo-reel.mp4", storagePath: "/videos/reels/spine-guard-quick-demo-reel.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/spine-guard-demo.mp4", duration: 40, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 11.8, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-30 11:00 AM", processedAt: "2026-05-30 11:01 AM", status: "ready", tags: ["spine", "demo", "reel"], usageCount: 0, fps: 30, audioChannels: 2, uploadedBy: "Admin Ravi", source: "upload" },
  { id: 15, originalName: "customer-success-mumbai-reel.mp4", storagePath: "/videos/reels/customer-success-mumbai-reel.mp4", cdnUrl: "https://cdn.sleepwell.com/videos/reels/customer-success.mp4", duration: 50, resolution: "1080x1920", aspectRatio: "9:16", codec: "H.264", fileSizeMb: 14.6, thumbnailUrl: "", language: "Hindi", uploadedAt: "2026-05-27 4:30 PM", processedAt: "2026-05-27 4:31 PM", status: "ready", tags: ["testimonial", "mumbai", "reel"], usageCount: 0, fps: 30, audioChannels: 2, uploadedBy: "Admin Priya", source: "ugc" },
];

// ---------- Assessments & Rewards ----------
export type Assessment = {
  id: number;
  title: string;
  type: "MCQ" | "True/False" | "Scenario" | "Flashcard" | "Quiz";
  module: string;
  questionsCount: number;
  passPercent: number;
  xpReward: number;
  status: "Active" | "Draft" | "Archived";
  retryPolicy: "Unlimited" | "Max 3" | "Max 5";
  retryCooldownHours: number;
  timerMinutes: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  showAnswersAfter: "Never" | "After attempt" | "After pass";
  xpTrigger: "On completion" | "On pass only" | "Partial XP";
  certificate: boolean;
  availabilityWindow: "Always" | "Scheduled";
  scheduledStart: string;
  scheduledEnd: string;
};

export const assessments: Assessment[] = [
  { id: 1, title: "Mattress 101 Quiz", type: "MCQ", module: "Mattress Fundamentals 101", questionsCount: 15, passPercent: 70, xpReward: 50, status: "Active", retryPolicy: "Max 3", retryCooldownHours: 24, timerMinutes: 15, shuffleQuestions: true, shuffleOptions: true, showAnswersAfter: "After attempt", xpTrigger: "On pass only", certificate: false, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 2, title: "Ortho Pro Assessment", type: "Quiz", module: "Orthopedic Mattress Deep Dive", questionsCount: 20, passPercent: 75, xpReward: 100, status: "Active", retryPolicy: "Max 3", retryCooldownHours: 48, timerMinutes: 25, shuffleQuestions: true, shuffleOptions: true, showAnswersAfter: "After pass", xpTrigger: "On pass only", certificate: true, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 3, title: "Sleep Science Flashcards", type: "Flashcard", module: "Sleep Science Basics", questionsCount: 30, passPercent: 60, xpReward: 75, status: "Active", retryPolicy: "Unlimited", retryCooldownHours: 0, timerMinutes: 0, shuffleQuestions: true, shuffleOptions: false, showAnswersAfter: "After attempt", xpTrigger: "On completion", certificate: false, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 4, title: "Customer Scenario Test", type: "Scenario", module: "Customer Handling Masterclass", questionsCount: 10, passPercent: 80, xpReward: 80, status: "Active", retryPolicy: "Max 5", retryCooldownHours: 24, timerMinutes: 30, shuffleQuestions: false, shuffleOptions: false, showAnswersAfter: "After pass", xpTrigger: "On pass only", certificate: true, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 5, title: "Sales Pitch Evaluation", type: "Quiz", module: "Sales Pitch Workshop", questionsCount: 12, passPercent: 70, xpReward: 120, status: "Draft", retryPolicy: "Max 3", retryCooldownHours: 48, timerMinutes: 20, shuffleQuestions: true, shuffleOptions: true, showAnswersAfter: "Never", xpTrigger: "Partial XP", certificate: false, availabilityWindow: "Scheduled", scheduledStart: "2026-06-15", scheduledEnd: "2026-06-30" },
  { id: 6, title: "Product Knowledge Sprint", type: "MCQ", module: "Product Comparison Guide", questionsCount: 25, passPercent: 65, xpReward: 40, status: "Active", retryPolicy: "Unlimited", retryCooldownHours: 0, timerMinutes: 10, shuffleQuestions: true, shuffleOptions: true, showAnswersAfter: "After attempt", xpTrigger: "On completion", certificate: false, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 7, title: "Warranty Process Quiz", type: "True/False", module: "Warranty & Returns Process", questionsCount: 10, passPercent: 80, xpReward: 30, status: "Active", retryPolicy: "Unlimited", retryCooldownHours: 0, timerMinutes: 8, shuffleQuestions: true, shuffleOptions: false, showAnswersAfter: "After pass", xpTrigger: "On pass only", certificate: false, availabilityWindow: "Always", scheduledStart: "", scheduledEnd: "" },
  { id: 8, title: "Advanced Sales Scenario", type: "Scenario", module: "Advanced Selling Techniques", questionsCount: 8, passPercent: 85, xpReward: 150, status: "Draft", retryPolicy: "Max 3", retryCooldownHours: 72, timerMinutes: 40, shuffleQuestions: true, shuffleOptions: true, showAnswersAfter: "Never", xpTrigger: "On pass only", certificate: true, availabilityWindow: "Scheduled", scheduledStart: "2026-06-15", scheduledEnd: "2026-07-15" },
];

export type XPRule = {
  id: number;
  action: string;
  xpPoints: number;
  rewardPoints: number;
  frequency: string;
  active: boolean;
  bonusMultiplier: number;
  bonusStart: string;
  bonusEnd: string;
};

export const xpRules: XPRule[] = [
  { id: 1, action: "Complete a learning module", xpPoints: 50, rewardPoints: 5, frequency: "Per module", active: true, bonusMultiplier: 2, bonusStart: "2026-06-14", bonusEnd: "2026-06-16" },
  { id: 2, action: "Pass an assessment", xpPoints: 30, rewardPoints: 3, frequency: "Per assessment", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 3, action: "Submit a UGC reel", xpPoints: 100, rewardPoints: 10, frequency: "Per submission", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 4, action: "Get UGC reel approved", xpPoints: 200, rewardPoints: 20, frequency: "Per approval", active: true, bonusMultiplier: 1.5, bonusStart: "2026-06-01", bonusEnd: "2026-06-30" },
  { id: 5, action: "Share a reel on social media", xpPoints: 15, rewardPoints: 2, frequency: "Daily max 3x", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 6, action: "Complete daily login streak (7 days)", xpPoints: 75, rewardPoints: 8, frequency: "Weekly", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 7, action: "Refer a new champion", xpPoints: 150, rewardPoints: 15, frequency: "Per referral", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 8, action: "Achieve top 10 leaderboard", xpPoints: 250, rewardPoints: 25, frequency: "Monthly", active: false, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 9, action: "Complete product catalog review", xpPoints: 25, rewardPoints: 3, frequency: "Per product", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
  { id: 10, action: "Watch urgent video", xpPoints: 10, rewardPoints: 1, frequency: "Per video", active: true, bonusMultiplier: 1, bonusStart: "", bonusEnd: "" },
];

export type RewardCatalogItem = {
  id: number;
  name: string;
  description: string;
  pointCost: number;
  stockLimit: number;
  stockRemaining: number;
  category: string;
  active: boolean;
};

export const rewardCatalog: RewardCatalogItem[] = [
  { id: 1, name: "₹500 Voucher", description: "Sleepwell product voucher worth ₹500", pointCost: 500, stockLimit: 100, stockRemaining: 67, category: "Voucher", active: true },
  { id: 2, name: "Branded T-Shirt", description: "Official Sleepwell branded t-shirt", pointCost: 300, stockLimit: 50, stockRemaining: 35, category: "Merchandise", active: true },
  { id: 3, name: "₹1000 Voucher", description: "Sleepwell product voucher worth ₹1000", pointCost: 900, stockLimit: 50, stockRemaining: 28, category: "Voucher", active: true },
  { id: 4, name: "Premium Pen Set", description: "Executive pen set with Sleepwell branding", pointCost: 200, stockLimit: 200, stockRemaining: 145, category: "Merchandise", active: true },
  { id: 5, name: "Training Certificate", description: "Official training completion certificate", pointCost: 100, stockLimit: 0, stockRemaining: 0, category: "Digital", active: true },
];

// ---------- Product Catalog ----------
export type Product = {
  id: number;
  name: string;
  category: string;
  priceRange: string;
  firmness: string;
  tier: "Premium" | "Mid-Range" | "Value";
  status: "Active" | "Draft" | "Discontinued";
  description: string;
  sellingPitch: string;
  features: string[];
  benefits: string[];
  tags: string[];
  images: string[];
};

export const products: Product[] = [
  { id: 1, name: "Sleepwell Ortho Pro", category: "Orthopedic", priceRange: "₹25,000 - ₹45,000", firmness: "Firm", tier: "Premium", status: "Active", description: "Premium orthopedic mattress with advanced support technology.", sellingPitch: "Doctor-recommended orthopedic support for a healthier spine.", features: ["5-zone support", "High-density foam", "Anti-microbial cover", "10-year warranty"], benefits: ["Reduces back pain", "Improves sleep posture", "Long-lasting comfort"], tags: ["ortho", "premium", "back-pain"], images: ["/images/products/ortho-pro.png"] },
  { id: 2, name: "DreamLite Supreme", category: "Memory Foam", priceRange: "₹18,000 - ₹35,000", firmness: "Medium", tier: "Premium", status: "Active", description: "Luxurious memory foam mattress with cooling technology.", sellingPitch: "Experience cloud-like comfort with cooling gel technology.", features: ["Cooling gel layer", "Memory foam core", "Breathable cover", "8-year warranty"], benefits: ["Regulates temperature", "Pressure relief", "Motion isolation"], tags: ["memory-foam", "cooling", "premium"], images: ["/images/products/dreamlite.png"] },
  { id: 3, name: "Sleepwell Spine Guard", category: "Orthopedic", priceRange: "₹15,000 - ₹28,000", firmness: "Firm", tier: "Mid-Range", status: "Active", description: "Mid-range orthopedic support for everyday comfort.", sellingPitch: "Spine protection that fits your budget.", features: ["3-zone support", "Rebonded foam", "Cotton cover", "7-year warranty"], benefits: ["Spinal alignment", "Budget-friendly", "Durable build"], tags: ["ortho", "mid-range", "spine"], images: ["/images/products/spine-guard.png"] },
  { id: 4, name: "Latex Plus Natural", category: "Latex", priceRange: "₹30,000 - ₹55,000", firmness: "Medium-Firm", tier: "Premium", status: "Active", description: "100% natural latex mattress for eco-conscious buyers.", sellingPitch: "Nature's best for your best sleep.", features: ["Natural latex", "Organic cotton cover", "No chemical treatment", "12-year warranty"], benefits: ["Eco-friendly", "Hypoallergenic", "Naturally cooling"], tags: ["latex", "natural", "eco"], images: ["/images/products/latex-plus.png"] },
  { id: 5, name: "Spring Comfort Plus", category: "Spring", priceRange: "₹12,000 - ₹22,000", firmness: "Medium-Soft", tier: "Mid-Range", status: "Active", description: "Pocket spring mattress with pillow top comfort.", sellingPitch: "Bouncy comfort meets modern design.", features: ["Pocket springs", "Pillow top", "Euro top design", "5-year warranty"], benefits: ["Excellent bounce", "Temperature neutral", "Great for couples"], tags: ["spring", "bouncy", "couples"], images: ["/images/products/spring-comfort.png"] },
  { id: 6, name: "Sleepwell Dignity", category: "Foam", priceRange: "₹8,000 - ₹15,000", firmness: "Medium", tier: "Value", status: "Active", description: "Affordable quality mattress for everyday use.", sellingPitch: "Quality sleep doesn't have to cost a fortune.", features: ["PU foam core", "Quilted cover", "Lightweight design", "3-year warranty"], benefits: ["Affordable", "Easy to maintain", "Good for guest rooms"], tags: ["budget", "foam", "value"], images: ["/images/products/dignity.png"] },
  { id: 7, name: "Sleepwell Regal", category: "Pocket Spring", priceRange: "₹20,000 - ₹38,000", firmness: "Medium", tier: "Premium", status: "Draft", description: "Ultra-premium pocket spring with zoning technology.", sellingPitch: "Luxury redefined with intelligent zoning.", features: ["7-zone pocket springs", "Memory foam layer", "Cashmere blend cover", "10-year warranty"], benefits: ["Targeted support", "Zero motion transfer", "Hotel-quality comfort"], tags: ["luxury", "pocket-spring", "premium"], images: ["/images/products/regal.png"] },
  { id: 8, name: "Sleepwell Navbharat", category: "Coir", priceRange: "₹5,000 - ₹12,000", firmness: "Firm", tier: "Value", status: "Discontinued", description: "Traditional coir mattress for basic support.", sellingPitch: "Time-tested comfort at the best value.", features: ["Coir core", "Cotton felt layer", "Basic cover", "2-year warranty"], benefits: ["Very affordable", "Natural materials", "Firm support"], tags: ["coir", "budget", "traditional"], images: ["/images/products/navbharat.png"] },
];

export const productCategories = [
  "All", "Orthopedic", "Memory Foam", "Latex", "Spring", "Pocket Spring", "Foam", "Coir"
];

// ---------- Reel Management ----------
export type Reel = {
  id: number;
  title: string;
  category: string;
  language: string;
  tags: string[];
  scheduledDate: string;
  expiresAt: string;
  status: "Draft" | "Pending" | "Approved" | "Published" | "Scheduled" | "Archived";
  views: number;
  thumbnail: string;
  targetSegment: TargetSegment;
  videoId: number | null;
};

export const reels: Reel[] = [
  { id: 1, title: "Ortho Pro Feature Walkthrough", category: "Product Demo", language: "Hindi", tags: ["ortho", "demo"], scheduledDate: "2026-06-01", expiresAt: "", status: "Published", views: 2450, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi"], experienceLevel: [...experienceOptions] }, videoId: 2 },
  { id: 2, title: "5 Reasons to Choose Latex", category: "Product Knowledge", language: "English", tags: ["latex", "tips"], scheduledDate: "2026-06-03", expiresAt: "", status: "Published", views: 1820, thumbnail: "", targetSegment: { regions: ["South", "West"], tiers: ["Gold", "Silver"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, videoId: 6 },
  { id: 3, title: "Customer Success Story - Mumbai", category: "Testimonial", language: "Hindi", tags: ["testimonial", "mumbai"], scheduledDate: "2026-06-05", expiresAt: "2026-09-05", status: "Approved", views: 0, thumbnail: "", targetSegment: { regions: ["West"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "Marathi"], experienceLevel: [...experienceOptions] }, videoId: null },
  { id: 4, title: "Spring vs Foam Comparison", category: "Product Knowledge", language: "English", tags: ["comparison", "spring", "foam"], scheduledDate: "2026-06-08", expiresAt: "", status: "Pending", views: 0, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, videoId: null },
  { id: 5, title: "Summer Sale Highlights", category: "Promotion", language: "Hindi", tags: ["sale", "summer"], scheduledDate: "2026-06-10", expiresAt: "2026-08-10", status: "Scheduled", views: 0, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, videoId: 8 },
  { id: 6, title: "Mattress Care Tips", category: "Tips & Care", language: "English", tags: ["care", "maintenance"], scheduledDate: "2026-06-12", expiresAt: "", status: "Pending", views: 0, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, videoId: null },
  { id: 7, title: "DreamLite Unboxing Experience", category: "Product Demo", language: "Hindi", tags: ["unboxing", "dreamlite"], scheduledDate: "2026-05-28", expiresAt: "", status: "Published", views: 3100, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi"], experienceLevel: [...experienceOptions] }, videoId: null },
  { id: 8, title: "Sleep Science Explained", category: "Education", language: "English", tags: ["science", "sleep"], scheduledDate: "2026-05-20", expiresAt: "", status: "Archived", views: 890, thumbnail: "", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["English"], experienceLevel: [...experienceOptions] }, videoId: 3 },
  { id: 9, title: "Regional Sale Pitch - South", category: "Sales Training", language: "Tamil", tags: ["sales", "south"], scheduledDate: "2026-06-15", expiresAt: "", status: "Draft", views: 0, thumbnail: "", targetSegment: { regions: ["South"], tiers: ["All"], roles: ["Sales Rep", "Dealer"], languages: ["Tamil", "Telugu"], experienceLevel: [...experienceOptions] }, videoId: null },
  { id: 10, title: "Spine Guard Quick Demo", category: "Product Demo", language: "Hindi", tags: ["demo", "spine"], scheduledDate: "2026-06-07", expiresAt: "", status: "Approved", views: 0, thumbnail: "", targetSegment: { regions: ["North"], tiers: ["All"], roles: roleOptions, languages: ["Hindi"], experienceLevel: [...experienceOptions] }, videoId: null },
];

export const reelCategories = ["All", "Product Demo", "Product Knowledge", "Testimonial", "Promotion", "Tips & Care", "Education", "Sales Training"];

// ---------- UGC Moderation ----------
export type UGCSubmission = {
  id: number;
  championName: string;
  championId: number;
  region: string;
  submissionDate: string;
  status: "Pending" | "Approved" | "Rejected" | "Under Review";
  videoTitle: string;
  avatar: string;
  language: string;
  tags: string[];
  videoUrl: string;
  pinned: boolean;
  reviewDeadline: string;
  reviewedAt?: string;
  reviewParams?: {
    brandCompliance: number;
    productAccuracy: number;
    videoQuality: number;
    languageAppropriateness: number;
    competitiveClaims: number;
    legalCompliance: number;
  };
  rejectReason?: string;
  featured: boolean;
  autoPublishToReels: boolean;
};

export const ugcLanguages = [
  "Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi",
];

export const ugcTagOptions = [
  "product-demo", "testimonial", "tutorial", "tips", "unboxing", "comparison",
  "sales-pitch", "customer-review", "feature-showcase", "behind-the-scenes",
  "ortho", "memory-foam", "latex", "spring", "foam", "coir", "eco", "premium",
];

export const ugcSubmissions: UGCSubmission[] = [
  { id: 1, championName: "Priya Sharma", championId: 101, region: "North", submissionDate: "2026-06-02", status: "Pending", videoTitle: "My Sleepwell Experience", avatar: "PS", language: "Hindi", tags: ["testimonial", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", pinned: true, reviewDeadline: "2026-06-05", featured: false, autoPublishToReels: false },
  { id: 2, championName: "Rahul Verma", championId: 102, region: "West", submissionDate: "2026-06-02", status: "Pending", videoTitle: "Ortho Pro Customer Review", avatar: "RV", language: "English", tags: ["customer-review", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", pinned: false, reviewDeadline: "2026-06-06", featured: false, autoPublishToReels: false },
  { id: 3, championName: "Sneha Reddy", championId: 103, region: "South", submissionDate: "2026-06-01", status: "Under Review", videoTitle: "Latex Plus Feature Showcase", avatar: "SR", language: "Telugu", tags: ["feature-showcase", "latex"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", pinned: false, reviewDeadline: "2026-06-04", featured: false, autoPublishToReels: true },
  { id: 4, championName: "Vikram Singh", championId: 104, region: "North", submissionDate: "2026-06-01", status: "Pending", videoTitle: "Mattress Buying Guide", avatar: "VS", language: "Hindi", tags: ["tutorial", "tips"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", pinned: false, reviewDeadline: "2026-06-08", featured: false, autoPublishToReels: false },
  { id: 5, championName: "Anita Desai", championId: 105, region: "West", submissionDate: "2026-05-31", status: "Pending", videoTitle: "DreamLite Sleep Test", avatar: "AD", language: "Marathi", tags: ["product-demo", "memory-foam"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", pinned: false, reviewDeadline: "2026-06-07", featured: false, autoPublishToReels: false },
  { id: 6, championName: "Arjun Kumar", championId: 106, region: "East", submissionDate: "2026-05-30", status: "Approved", videoTitle: "Spring Comfort Review", avatar: "AK", language: "Bengali", tags: ["customer-review", "spring"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 9, productAccuracy: 8, videoQuality: 7, languageAppropriateness: 9, competitiveClaims: 10, legalCompliance: 9 }, reviewedAt: "2026-05-31 14:20", pinned: false, reviewDeadline: "", featured: true, autoPublishToReels: true },
  { id: 7, championName: "Meera Patel", championId: 107, region: "West", submissionDate: "2026-05-29", status: "Rejected", videoTitle: "Why I Switched Brands", avatar: "MP", language: "Gujarati", tags: ["comparison", "premium"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 3, productAccuracy: 5, videoQuality: 6, languageAppropriateness: 8, competitiveClaims: 2, legalCompliance: 4 }, rejectReason: "Contains competitive claims and brand comparison that violates policy.", reviewedAt: "2026-05-30 10:15", pinned: false, reviewDeadline: "", featured: false, autoPublishToReels: false },
  { id: 8, championName: "Deepak Joshi", championId: 108, region: "North", submissionDate: "2026-05-28", status: "Approved", videoTitle: "Spine Guard Demo", avatar: "DJ", language: "Hindi", tags: ["product-demo", "ortho"], videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4", reviewParams: { brandCompliance: 10, productAccuracy: 9, videoQuality: 8, languageAppropriateness: 9, competitiveClaims: 10, legalCompliance: 10 }, reviewedAt: "2026-05-29 16:45", pinned: false, reviewDeadline: "", featured: false, autoPublishToReels: true },
];

// ---------- Champions (Per-Champion Activity Analytics) ----------
export type Champion = {
  id: number;
  name: string;
  email: string;
  phone: string;
  region: string;
  role: string;
  dealerTier: "Gold" | "Silver" | "Bronze";
  language: string;
  xp: number;
  level: "Bronze" | "Silver" | "Gold" | "Platinum";
  joinDate: string;
  lastActive: string;
  avatar: string;
  modulesCompleted: number;
  modulesInProgress: number;
  assessmentsPassed: number;
  ugcSubmitted: number;
  ugcApproved: number;
  reelsShared: number;
  loginStreak: number;
  totalXPThisMonth: number;
  badges: number;
  rewardPoints: number;
  status: "Active" | "Inactive" | "Suspended";
  riskFlag: boolean;
};

export const champions: Champion[] = [
  { id: 101, name: "Priya Sharma", email: "priya@example.com", phone: "+91-98765-43210", region: "North", role: "Sales Rep", dealerTier: "Gold", language: "Hindi", xp: 4850, level: "Platinum", joinDate: "2025-08-15", lastActive: "2026-06-03", avatar: "PS", modulesCompleted: 38, modulesInProgress: 2, assessmentsPassed: 12, ugcSubmitted: 8, ugcApproved: 6, reelsShared: 15, loginStreak: 21, totalXPThisMonth: 620, badges: 12, rewardPoints: 485, status: "Active", riskFlag: false },
  { id: 102, name: "Rahul Verma", email: "rahul@example.com", phone: "+91-87654-32109", region: "West", role: "Dealer", dealerTier: "Gold", language: "English", xp: 4150, level: "Gold", joinDate: "2025-09-01", lastActive: "2026-06-02", avatar: "RV", modulesCompleted: 32, modulesInProgress: 3, assessmentsPassed: 10, ugcSubmitted: 5, ugcApproved: 4, reelsShared: 10, loginStreak: 14, totalXPThisMonth: 480, badges: 9, rewardPoints: 415, status: "Active", riskFlag: false },
  { id: 103, name: "Sneha Reddy", email: "sneha@example.com", phone: "+91-76543-21098", region: "South", role: "Sales Rep", dealerTier: "Silver", language: "Telugu", xp: 4280, level: "Gold", joinDate: "2025-09-15", lastActive: "2026-06-03", avatar: "SR", modulesCompleted: 30, modulesInProgress: 4, assessmentsPassed: 9, ugcSubmitted: 6, ugcApproved: 3, reelsShared: 12, loginStreak: 7, totalXPThisMonth: 510, badges: 9, rewardPoints: 428, status: "Active", riskFlag: false },
  { id: 104, name: "Vikram Singh", email: "vikram@example.com", phone: "+91-65432-10987", region: "North", role: "Field Manager", dealerTier: "Gold", language: "Hindi", xp: 4620, level: "Platinum", joinDate: "2025-08-20", lastActive: "2026-06-03", avatar: "VS", modulesCompleted: 35, modulesInProgress: 1, assessmentsPassed: 11, ugcSubmitted: 4, ugcApproved: 3, reelsShared: 8, loginStreak: 28, totalXPThisMonth: 550, badges: 11, rewardPoints: 462, status: "Active", riskFlag: false },
  { id: 105, name: "Anita Desai", email: "anita@example.com", phone: "+91-54321-09876", region: "West", role: "Dealer", dealerTier: "Silver", language: "Marathi", xp: 4410, level: "Gold", joinDate: "2025-10-01", lastActive: "2026-06-01", avatar: "AD", modulesCompleted: 28, modulesInProgress: 2, assessmentsPassed: 8, ugcSubmitted: 7, ugcApproved: 5, reelsShared: 9, loginStreak: 5, totalXPThisMonth: 390, badges: 10, rewardPoints: 441, status: "Active", riskFlag: false },
  { id: 106, name: "Arjun Kumar", email: "arjun@example.com", phone: "+91-43210-98765", region: "East", role: "Sales Rep", dealerTier: "Bronze", language: "Bengali", xp: 2100, level: "Silver", joinDate: "2025-11-15", lastActive: "2026-05-20", avatar: "AK", modulesCompleted: 15, modulesInProgress: 1, assessmentsPassed: 5, ugcSubmitted: 3, ugcApproved: 2, reelsShared: 4, loginStreak: 0, totalXPThisMonth: 50, badges: 5, rewardPoints: 210, status: "Inactive", riskFlag: true },
  { id: 107, name: "Meera Patel", email: "meera@example.com", phone: "+91-32109-87654", region: "West", role: "Distributor", dealerTier: "Gold", language: "Gujarati", xp: 3800, level: "Gold", joinDate: "2025-09-10", lastActive: "2026-06-02", avatar: "MP", modulesCompleted: 25, modulesInProgress: 3, assessmentsPassed: 7, ugcSubmitted: 10, ugcApproved: 4, reelsShared: 8, loginStreak: 12, totalXPThisMonth: 420, badges: 8, rewardPoints: 380, status: "Active", riskFlag: false },
  { id: 108, name: "Deepak Joshi", email: "deepak@example.com", phone: "+91-21098-76543", region: "North", role: "Sales Rep", dealerTier: "Silver", language: "Hindi", xp: 1900, level: "Silver", joinDate: "2025-12-01", lastActive: "2026-05-18", avatar: "DJ", modulesCompleted: 12, modulesInProgress: 2, assessmentsPassed: 4, ugcSubmitted: 2, ugcApproved: 1, reelsShared: 2, loginStreak: 0, totalXPThisMonth: 30, badges: 3, rewardPoints: 190, status: "Inactive", riskFlag: true },
  { id: 109, name: "Kavita Nair", email: "kavita@example.com", phone: "+91-10987-65432", region: "South", role: "Sales Rep", dealerTier: "Bronze", language: "Malayalam", xp: 950, level: "Bronze", joinDate: "2026-02-01", lastActive: "2026-05-25", avatar: "KN", modulesCompleted: 8, modulesInProgress: 1, assessmentsPassed: 2, ugcSubmitted: 1, ugcApproved: 0, reelsShared: 1, loginStreak: 0, totalXPThisMonth: 20, badges: 2, rewardPoints: 95, status: "Inactive", riskFlag: true },
  { id: 110, name: "Suresh Menon", email: "suresh@example.com", phone: "+91-09876-54321", region: "South", role: "Dealer", dealerTier: "Silver", language: "Tamil", xp: 3200, level: "Gold", joinDate: "2025-10-15", lastActive: "2026-06-03", avatar: "SM", modulesCompleted: 22, modulesInProgress: 2, assessmentsPassed: 6, ugcSubmitted: 4, ugcApproved: 3, reelsShared: 7, loginStreak: 10, totalXPThisMonth: 350, badges: 7, rewardPoints: 320, status: "Active", riskFlag: false },
];

export const championActivityTimeline = [
  { date: "2026-06-03", activities: [
    { time: "10:32 AM", action: "Completed module", target: "Customer Handling Masterclass", xp: 50 },
    { time: "09:15 AM", action: "Passed assessment", target: "Customer Scenario Test", xp: 80 },
    { time: "08:00 AM", action: "Daily login", target: "Login streak day 21", xp: 10 },
  ]},
  { date: "2026-06-02", activities: [
    { time: "4:45 PM", action: "Submitted UGC reel", target: "Ortho Pro Demo", xp: 100 },
    { time: "2:30 PM", action: "Watched video", target: "Latex Technology Overview", xp: 0 },
    { time: "11:00 AM", action: "Shared reel", target: "5 Reasons to Choose Latex", xp: 15 },
    { time: "08:05 AM", action: "Daily login", target: "Login streak day 20", xp: 10 },
  ]},
  { date: "2026-06-01", activities: [
    { time: "3:20 PM", action: "Completed module", target: "Sleep Science Basics", xp: 75 },
    { time: "1:00 PM", action: "Viewed product", target: "Ortho Pro", xp: 0 },
    { time: "08:10 AM", action: "Daily login", target: "Login streak day 19", xp: 10 },
  ]},
];

export const championXPWeekly = [
  { week: "W1", xp: 120 },
  { week: "W2", xp: 95 },
  { week: "W3", xp: 145 },
  { week: "W4", xp: 130 },
  { week: "W5", xp: 180 },
  { week: "W6", xp: 155 },
  { week: "W7", xp: 200 },
  { week: "W8", xp: 165 },
];

export const championModuleProgress = [
  { module: "Mattress 101", progress: 100, status: "Completed" },
  { module: "Ortho Deep Dive", progress: 100, status: "Completed" },
  { module: "Sleep Science", progress: 100, status: "Completed" },
  { module: "Customer Handling", progress: 75, status: "In Progress" },
  { module: "Latex Technology", progress: 30, status: "In Progress" },
  { module: "Advanced Selling", progress: 0, status: "Not Started" },
];

// ---------- Notifications ----------
export type NotificationTemplate = {
  id: number;
  name: string;
  triggerEvent: string;
  channel: "Push" | "In-app" | "Both";
  messageTemplate: string;
  active: boolean;
  advanceNoticeDays: number;
  frequencyCap: string;
};

export const notificationTemplates: NotificationTemplate[] = [
  { id: 1, name: "New Module Published", triggerEvent: "Module published", channel: "Both", messageTemplate: "New learning module: {{module_title}} is now available! Earn {{xp_earned}} XP.", active: true, advanceNoticeDays: 0, frequencyCap: "Per module" },
  { id: 2, name: "UGC Approved", triggerEvent: "UGC approved", channel: "Both", messageTemplate: "Your reel was approved! +{{xp_earned}} XP earned. Keep creating!", active: true, advanceNoticeDays: 0, frequencyCap: "Per approval" },
  { id: 3, name: "UGC Rejected", triggerEvent: "UGC rejected", channel: "Both", messageTemplate: "Your reel needs revision. Reason: {{rejection_reason}}. Try again!", active: true, advanceNoticeDays: 0, frequencyCap: "Per rejection" },
  { id: 4, name: "XP Milestone", triggerEvent: "XP threshold reached", channel: "Push", messageTemplate: "Congratulations {{champion_name}}! You've reached {{xp_earned}} XP!", active: true, advanceNoticeDays: 0, frequencyCap: "Per milestone" },
  { id: 5, name: "Level Up", triggerEvent: "Level achieved", channel: "Both", messageTemplate: "You've leveled up to {{badge_name}}! Amazing work, {{champion_name}}!", active: true, advanceNoticeDays: 0, frequencyCap: "Per level-up" },
  { id: 6, name: "Urgent Video", triggerEvent: "Urgent video pinned", channel: "Push", messageTemplate: "Important: {{module_title}}. Please watch immediately.", active: true, advanceNoticeDays: 0, frequencyCap: "Per video" },
  { id: 7, name: "Assessment Deadline", triggerEvent: "Quiz deadline approaching", channel: "Push", messageTemplate: "Reminder: {{module_title}} quiz closes in {{days_remaining}} days.", active: true, advanceNoticeDays: 3, frequencyCap: "Max 2 per quiz" },
  { id: 8, name: "Scheduled Module Notice", triggerEvent: "Module scheduled to publish", channel: "Push", messageTemplate: "Coming soon: {{module_title}} goes live on {{scheduled_date}}.", active: false, advanceNoticeDays: 2, frequencyCap: "Per module" },
];

export type BroadcastNotification = {
  id: number;
  title: string;
  message: string;
  targetSegment: TargetSegment;
  scheduledAt: string;
  status: "Draft" | "Scheduled" | "Sent";
  sentAt: string;
  recipientCount: number;
  deliveryRate: number;
  deliveryType: ("In-App" | "Push")[];
  destination: string;
};

export const broadcastNotifications: BroadcastNotification[] = [
  { id: 1, title: "Weekend XP Bonus!", message: "Double XP on all modules this weekend! Don't miss out.", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, scheduledAt: "2026-06-06 09:00", status: "Scheduled", sentAt: "", recipientCount: 0, deliveryRate: 0, deliveryType: ["In-App", "Push"], destination: "Home Banner" },
  { id: 2, title: "New Product Launch", message: "Sleepwell Regal is here! Learn about it in the new module.", targetSegment: { regions: ["North", "West"], tiers: ["Gold", "Silver"], roles: ["Sales Rep", "Dealer"], languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, scheduledAt: "2026-06-10 10:00", status: "Scheduled", sentAt: "", recipientCount: 0, deliveryRate: 0, deliveryType: ["In-App", "Push"], destination: "Learning Module - Sleepwell Regal" },
  { id: 3, title: "Monthly Leaderboard Update", message: "May leaderboard is finalized! Check your ranking now.", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, scheduledAt: "", status: "Sent", sentAt: "2026-06-01 08:00", recipientCount: 2847, deliveryRate: 94.2, deliveryType: ["In-App", "Push"], destination: "Leaderboard Page" },
  { id: 4, title: "Maintenance Notice", message: "App maintenance scheduled for June 8, 2-4 AM IST.", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, scheduledAt: "", status: "Sent", sentAt: "2026-05-30 18:00", recipientCount: 2847, deliveryRate: 96.1, deliveryType: ["Push"], destination: "App-wide Alert" },
];

// ---------- Notification History ----------
export type NotificationHistoryItem = {
  id: number;
  title: string;
  message: string;
  type: "Template" | "Broadcast";
  channel: "Push" | "In-App" | "Both";
  destination: string;
  targetSegment: TargetSegment;
  sentAt: string;
  recipientCount: number;
  deliveryRate: number;
  openRate: number;
  status: "Delivered" | "Partial" | "Failed";
};

export const notificationHistory: NotificationHistoryItem[] = [
  { id: 1, title: "Monthly Leaderboard Update", message: "May leaderboard is finalized! Check your ranking now.", type: "Broadcast", channel: "Both", destination: "Leaderboard Page", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-06-01 08:00", recipientCount: 2847, deliveryRate: 94.2, openRate: 68.5, status: "Delivered" },
  { id: 2, title: "Maintenance Notice", message: "App maintenance scheduled for June 8, 2-4 AM IST.", type: "Broadcast", channel: "Push", destination: "App-wide Alert", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-05-30 18:00", recipientCount: 2847, deliveryRate: 96.1, openRate: 42.3, status: "Delivered" },
  { id: 3, title: "New Module Published", message: "New learning module: Mattress Fundamentals 101 is now available! Earn 50 XP.", type: "Template", channel: "Both", destination: "Learning Module - Mattress Fundamentals 101", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, sentAt: "2026-05-15 09:00", recipientCount: 2100, deliveryRate: 91.8, openRate: 72.1, status: "Delivered" },
  { id: 4, title: "UGC Approved", message: "Your reel was approved! +200 XP earned. Keep creating!", type: "Template", channel: "Both", destination: "UGC Gallery - My Submissions", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-05-28 14:30", recipientCount: 12, deliveryRate: 100, openRate: 91.7, status: "Delivered" },
  { id: 5, title: "Urgent Video", message: "Important: Product Recall: DreamLite Supreme. Please watch immediately.", type: "Template", channel: "Push", destination: "Urgent Video Section", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-06-02 06:00", recipientCount: 2847, deliveryRate: 88.4, openRate: 54.2, status: "Partial" },
  { id: 6, title: "XP Milestone", message: "Congratulations Rahul! You've reached 1500 XP!", type: "Template", channel: "Push", destination: "Profile - XP Dashboard", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-05-25 11:00", recipientCount: 1, deliveryRate: 100, openRate: 0, status: "Failed" },
  { id: 7, title: "Assessment Deadline", message: "Reminder: Ortho Pro Assessment quiz closes in 3 days.", type: "Template", channel: "Push", destination: "Assessment - Ortho Pro Assessment", targetSegment: { regions: ["All India"], tiers: ["Gold", "Silver"], roles: ["Sales Rep", "Dealer"], languages: ["Hindi", "English"], experienceLevel: [...experienceOptions] }, sentAt: "2026-05-27 09:00", recipientCount: 845, deliveryRate: 92.3, openRate: 61.8, status: "Delivered" },
  { id: 8, title: "Level Up", message: "You've leveled up to Gold Champion! Amazing work, Priya!", type: "Template", channel: "Both", destination: "Profile - Level Badge", targetSegment: { regions: ["All India"], tiers: ["All"], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, sentAt: "2026-05-22 16:00", recipientCount: 3, deliveryRate: 100, openRate: 100, status: "Delivered" },
];

// Notification destination options
export const notificationDestinationOptions = [
  "Home Banner",
  "App-wide Alert",
  "Leaderboard Page",
  "Profile - XP Dashboard",
  "Profile - Level Badge",
  "UGC Gallery - My Submissions",
  "Urgent Video Section",
  "Learning Module",
  "Assessment Page",
  "Product Catalog Page",
  "Reels Feed",
  "Notification Center",
  "Custom Deep Link",
  "Custom",
];

// ---------- Analytics ----------
export const moduleCompletionRates = [
  { module: "Mattress 101", rate: 82 },
  { module: "Ortho Deep Dive", rate: 68 },
  { module: "Sleep Science", rate: 74 },
  { module: "Customer Handling", rate: 91 },
  { module: "Warranty Process", rate: 56 },
  { module: "Latex Tech", rate: 63 },
];

export const quizPassRates = [
  { assessment: "Mattress 101", passRate: 78 },
  { assessment: "Ortho Pro", passRate: 65 },
  { assessment: "Sleep Science", passRate: 82 },
  { assessment: "Customer Scenario", passRate: 71 },
  { assessment: "Warranty Quiz", passRate: 88 },
];

export const timeSpentPerModule = [
  { module: "Mattress 101", avgMinutes: 25 },
  { module: "Ortho Deep Dive", avgMinutes: 45 },
  { module: "Sleep Science", avgMinutes: 30 },
  { module: "Customer Handling", avgMinutes: 35 },
  { module: "Warranty Process", avgMinutes: 20 },
  { module: "Latex Tech", avgMinutes: 28 },
];

export const topPerformingReels = [
  { title: "DreamLite Unboxing", views: 3100, likes: 420, shares: 85 },
  { title: "Ortho Pro Walkthrough", views: 2450, likes: 340, shares: 62 },
  { title: "5 Reasons Latex", views: 1820, likes: 280, shares: 48 },
  { title: "Sleep Science Explained", views: 890, likes: 150, shares: 30 },
  { title: "Spring vs Foam", views: 0, likes: 0, shares: 0 },
];

export const productViewCounts = [
  { product: "Ortho Pro", views: 4520 },
  { product: "DreamLite", views: 3890 },
  { product: "Spine Guard", views: 2650 },
  { product: "Latex Plus", views: 2100 },
  { product: "Spring Comfort", views: 1780 },
  { product: "Dignity", views: 1240 },
];

export const searchTrends = [
  { term: "orthopedic", count: 580 },
  { term: "memory foam", count: 420 },
  { term: "latex", count: 350 },
  { term: "budget mattress", count: 290 },
  { term: "back pain", count: 260 },
  { term: "cooling", count: 210 },
];

export const xpDistribution = [
  { range: "0-200", champions: 450 },
  { range: "201-500", champions: 620 },
  { range: "501-1000", champions: 780 },
  { range: "1001-2000", champions: 590 },
  { range: "2001+", champions: 407 },
];

export const regionalPerformance = [
  { region: "North", activeChampions: 820, avgXP: 1320, completionRate: 76 },
  { region: "South", activeChampions: 750, avgXP: 1280, completionRate: 72 },
  { region: "West", activeChampions: 680, avgXP: 1190, completionRate: 71 },
  { region: "East", activeChampions: 597, avgXP: 1150, completionRate: 68 },
];

export const leaderboardSnapshot = [
  { rank: 1, name: "Priya Sharma", xp: 4850, region: "North", badges: 12 },
  { rank: 2, name: "Vikram Singh", xp: 4620, region: "North", badges: 11 },
  { rank: 3, name: "Anita Desai", xp: 4410, region: "West", badges: 10 },
  { rank: 4, name: "Sneha Reddy", xp: 4280, region: "South", badges: 9 },
  { rank: 5, name: "Rahul Verma", xp: 4150, region: "West", badges: 9 },
];

// ---------- Settings ----------
export const roles = [
  { id: 1, name: "Super Admin", description: "Full system access with all permissions", userCount: 3, permissions: ["Manage Users", "Manage Content", "View Analytics", "Adjust XP", "Manage Rewards", "System Config"] },
  { id: 2, name: "Content Manager", description: "Manage learning modules, reels, and UGC", userCount: 5, permissions: ["Manage Content", "Review UGC", "Publish Modules", "Manage Reels"] },
  { id: 3, name: "Analytics Viewer", description: "Read-only access to analytics and reports", userCount: 8, permissions: ["View Analytics", "Export Reports"] },
  { id: 4, name: "Support Agent", description: "Handle champion queries and basic adjustments", userCount: 12, permissions: ["View Champions", "Adjust XP", "Reset Password"] },
];

export const governanceRules = [
  { id: 1, rule: "All UGC content must be reviewed before publishing", category: "Content", active: true },
  { id: 2, rule: "Product claims must be verified by Super Admin", category: "Compliance", active: true },
  { id: 3, rule: "Learning modules require approval for publish", category: "Content", active: true },
  { id: 4, rule: "Champion data retention: 2 years after deactivation", category: "Data Privacy", active: true },
  { id: 5, rule: "Reels with competitor mentions must be flagged", category: "Compliance", active: true },
  { id: 6, rule: "XP adjustments require mandatory reason note", category: "Rewards", active: true },
  { id: 7, rule: "Price-sensitive content needs quarterly review", category: "Compliance", active: true },
  { id: 8, rule: "Regional content must match language guidelines", category: "Content", active: true },
  { id: 9, rule: "Max 5 push notifications per champion per day", category: "Notification", active: true },
  { id: 10, rule: "Rejected UGC deleted after 90 days", category: "Data Privacy", active: true },
  { id: 11, rule: "Session timeout after 30 mins inactivity", category: "Security", active: true },
  { id: 12, rule: "Flag champion if XP earned > 500 in one day", category: "XP Integrity", active: true },
];

export type AuditLogEntry = {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  details: string;
  ipAddress: string;
};

export const auditLog: AuditLogEntry[] = [
  { id: 1, timestamp: "2026-06-02 14:32:10", user: "Admin Ravi", action: "Published", target: "Module: Mattress 101", details: "Status changed from Review to Published", ipAddress: "192.168.1.45" },
  { id: 2, timestamp: "2026-06-02 13:45:22", user: "Admin Priya", action: "Approved", target: "UGC: Ortho Pro Review", details: "All review parameters passed", ipAddress: "192.168.1.32" },
  { id: 3, timestamp: "2026-06-02 12:15:08", user: "Admin Ravi", action: "Created", target: "Reel: Summer Sale Highlights", details: "New reel added as Draft", ipAddress: "192.168.1.45" },
  { id: 4, timestamp: "2026-06-02 11:30:45", user: "Admin Ravi", action: "Rejected", target: "UGC: Why I Switched", details: "Competitive claims violation", ipAddress: "192.168.1.45" },
  { id: 5, timestamp: "2026-06-01 17:22:33", user: "Admin Neha", action: "Updated", target: "XP Rule: UGC Approval", details: "XP changed from 150 to 200", ipAddress: "192.168.1.78" },
  { id: 6, timestamp: "2026-06-01 16:10:19", user: "Admin Priya", action: "Archived", target: "Module: Seasonal Campaign", details: "End of season - moved to archive", ipAddress: "192.168.1.32" },
  { id: 7, timestamp: "2026-06-01 14:55:42", user: "Admin Ravi", action: "Added", target: "Product: Sleepwell Regal", details: "New product added as Draft", ipAddress: "192.168.1.45" },
  { id: 8, timestamp: "2026-06-01 13:20:11", user: "Admin Neha", action: "Updated", target: "Assessment: Sales Pitch Eval", details: "Added 2 new questions", ipAddress: "192.168.1.78" },
  { id: 9, timestamp: "2026-05-31 18:45:00", user: "Admin Ravi", action: "Published", target: "Urgent Video: Recall Notice", details: "Set as Critical priority, pinned", ipAddress: "192.168.1.45" },
  { id: 10, timestamp: "2026-05-31 15:30:28", user: "Admin Priya", action: "XP Adjust", target: "Champion: Priya Sharma", details: "Added +50 XP (reason: manual correction)", ipAddress: "192.168.1.32" },
  { id: 11, timestamp: "2026-05-31 12:00:00", user: "System", action: "Auto-Publish", target: "Module: Ortho Deep Dive", details: "Scheduled publish executed at 12:00 PM", ipAddress: "system" },
  { id: 12, timestamp: "2026-05-30 23:59:00", user: "System", action: "Auto-Expire", target: "Reel: Old Campaign Reel", details: "Expired per scheduledAt field", ipAddress: "system" },
];

export type GlobalConfig = {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  xpFreezeMode: boolean;
  xpFreezeReason: string;
  ugcSubmissionPause: boolean;
  ugcPauseMessage: string;
  defaultLanguage: string;
  contentWatermark: boolean;
  maxVideoDuration: number;
  minVideoResolution: string;
  xpDecayRule: boolean;
  xpDecayPercent: number;
  leaderboardResetCycle: string;
  maxNotificationsPerDay: number;
  sessionTimeoutMinutes: number;
};

export const globalConfig: GlobalConfig = {
  maintenanceMode: false,
  maintenanceMessage: "We are currently performing maintenance. Please check back later.",
  xpFreezeMode: false,
  xpFreezeReason: "",
  ugcSubmissionPause: false,
  ugcPauseMessage: "UGC submissions are temporarily paused.",
  defaultLanguage: "English",
  contentWatermark: true,
  maxVideoDuration: 10,
  minVideoResolution: "720p",
  xpDecayRule: false,
  xpDecayPercent: 5,
  leaderboardResetCycle: "Monthly",
  maxNotificationsPerDay: 5,
  sessionTimeoutMinutes: 30,
};

// ============================================================
// CMS LAYER — Independent Entities
// ============================================================

// ---------- Asset Library ----------
export type AssetType = 'video' | 'reel' | 'pdf' | 'image' | 'audio' | 'external';
export type AssetStatus = 'Draft' | 'Review' | 'Published' | 'Archived';

export type Asset = {
  id: string;
  type: AssetType;
  title: string;
  url: string;
  thumbnailUrl: string;
  fileSize?: string;
  duration?: number;
  tags: string[];
  category: string;
  language: string[];
  roleMapping: string[];
  status: AssetStatus;
  version: number;
  usageCount: number;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  metadata: Record<string, string>;
};

export const assetCategories = [
  'All', 'Product Knowledge', 'Sales Training', 'Compliance', 'Onboarding',
  'Science', 'Soft Skills', 'Marketing', 'Testimonial',
];

export const assets: Asset[] = [
  { id: 'a-v1', type: 'video', title: 'Mattress Fundamentals Explained', url: 'https://cdn.sleepwell.com/videos/mattress-fundamentals.mp4', thumbnailUrl: '', fileSize: '48.3 MB', duration: 272, tags: ['mattress', 'basics'], category: 'Product Knowledge', language: ['Hindi', 'English'], roleMapping: ['Sales Rep', 'Dealer'], status: 'Published', version: 3, usageCount: 5, uploadedBy: 'Admin Priya', createdAt: '2026-05-10', updatedAt: '2026-05-15', description: 'Core mattress types and construction.', metadata: { resolution: '1920x1080', codec: 'H.264', fps: '30' } },
  { id: 'a-v2', type: 'video', title: 'Ortho Pro Deep Dive', url: 'https://cdn.sleepwell.com/videos/ortho-pro-deep-dive.mp4', thumbnailUrl: '', fileSize: '102.5 MB', duration: 540, tags: ['ortho', 'premium'], category: 'Product Knowledge', language: ['Hindi'], roleMapping: ['Sales Rep'], status: 'Published', version: 2, usageCount: 3, uploadedBy: 'Admin Ravi', createdAt: '2026-05-12', updatedAt: '2026-05-20', description: 'Comprehensive ortho features.', metadata: { resolution: '1920x1080', codec: 'H.264', fps: '30' } },
  { id: 'a-v3', type: 'video', title: 'Customer Handling Masterclass', url: 'https://cdn.sleepwell.com/videos/customer-handling.mp4', thumbnailUrl: '', fileSize: '78.2 MB', duration: 420, tags: ['soft-skills', 'customer'], category: 'Soft Skills', language: ['Hindi', 'English'], roleMapping: roleOptions, status: 'Published', version: 4, usageCount: 8, uploadedBy: 'Admin Neha', createdAt: '2026-05-08', updatedAt: '2026-05-22', description: 'Techniques for handling customer queries.', metadata: { resolution: '1920x1080', codec: 'H.264', fps: '30' } },
  { id: 'a-r1', type: 'reel', title: 'Ortho Pro 60-Second Demo Reel', url: 'https://cdn.sleepwell.com/reels/ortho-pro-demo.mp4', thumbnailUrl: '', fileSize: '12.5 MB', duration: 60, tags: ['ortho', 'demo', 'reel'], category: 'Product Knowledge', language: ['Hindi'], roleMapping: ['Sales Rep', 'Dealer'], status: 'Published', version: 1, usageCount: 2, uploadedBy: 'Admin Ravi', createdAt: '2026-05-28', updatedAt: '2026-05-28', description: '9:16 portrait reel for ortho demo.', metadata: { aspectRatio: '9:16', resolution: '1080x1920' } },
  { id: 'a-r2', type: 'reel', title: 'Latex Benefits Reel', url: 'https://cdn.sleepwell.com/reels/latex-benefits.mp4', thumbnailUrl: '', fileSize: '8.2 MB', duration: 45, tags: ['latex', 'tips'], category: 'Product Knowledge', language: ['English'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 1, uploadedBy: 'Admin Priya', createdAt: '2026-05-29', updatedAt: '2026-05-30', description: 'Short reel on latex advantages.', metadata: { aspectRatio: '9:16', resolution: '1080x1920' } },
  { id: 'a-p1', type: 'pdf', title: 'Product Comparison Guide 2026', url: 'https://cdn.sleepwell.com/docs/product-comparison-2026.pdf', thumbnailUrl: '', fileSize: '2.4 MB', duration: undefined, tags: ['comparison', 'catalog'], category: 'Product Knowledge', language: ['English'], roleMapping: roleOptions, status: 'Published', version: 2, usageCount: 6, uploadedBy: 'Admin Priya', createdAt: '2026-04-01', updatedAt: '2026-05-10', description: 'Complete product range comparison PDF.', metadata: { pages: '24', format: 'A4' } },
  { id: 'a-p2', type: 'pdf', title: 'Warranty & Returns Policy', url: 'https://cdn.sleepwell.com/docs/warranty-returns.pdf', thumbnailUrl: '', fileSize: '1.1 MB', duration: undefined, tags: ['warranty', 'compliance'], category: 'Compliance', language: ['Hindi', 'English'], roleMapping: roleOptions, status: 'Published', version: 5, usageCount: 4, uploadedBy: 'Admin Neha', createdAt: '2026-01-15', updatedAt: '2026-06-01', description: 'Official warranty and returns process.', metadata: { pages: '12', format: 'A4' } },
  { id: 'a-i1', type: 'image', title: 'Ortho Pro Product Banner', url: '/images/products/ortho-pro.png', thumbnailUrl: '/images/products/ortho-pro.png', fileSize: '890 KB', duration: undefined, tags: ['ortho', 'banner', 'product'], category: 'Marketing', language: ['English'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 3, uploadedBy: 'Admin Ravi', createdAt: '2026-05-01', updatedAt: '2026-05-01', description: 'Official Ortho Pro product image.', metadata: { dimensions: '1920x1080', format: 'PNG' } },
  { id: 'a-i2', type: 'image', title: 'DreamLite Lifestyle Shot', url: '/images/products/dreamlite.png', thumbnailUrl: '/images/products/dreamlite.png', fileSize: '1.1 MB', duration: undefined, tags: ['dreamlite', 'lifestyle', 'memory-foam'], category: 'Marketing', language: ['English'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 2, uploadedBy: 'Admin Priya', createdAt: '2026-05-02', updatedAt: '2026-05-02', description: 'DreamLite supreme lifestyle photograph.', metadata: { dimensions: '1920x1080', format: 'PNG' } },
  { id: 'a-au1', type: 'audio', title: 'Mattress Care Tips Podcast', url: 'https://cdn.sleepwell.com/audio/mattress-care-tips.mp3', thumbnailUrl: '', fileSize: '18.4 MB', duration: 1140, tags: ['care', 'tips', 'audio'], category: 'Product Knowledge', language: ['Hindi'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 1, uploadedBy: 'Admin Priya', createdAt: '2026-05-20', updatedAt: '2026-05-20', description: 'Audio guide on mattress care and maintenance.', metadata: { bitrate: '128kbps', format: 'MP3' } },
  { id: 'a-e1', type: 'external', title: 'Sleepwell Official Website', url: 'https://www.sleepwell.in', thumbnailUrl: '', fileSize: undefined, duration: undefined, tags: ['brand', 'reference'], category: 'Marketing', language: ['Hindi', 'English'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 2, uploadedBy: 'Admin Ravi', createdAt: '2026-01-01', updatedAt: '2026-01-01', description: 'Official Sleepwell brand website.', metadata: { domain: 'sleepwell.in' } },
  { id: 'a-e2', type: 'external', title: 'Sleep Foundation Article', url: 'https://www.sleepfoundation.org/sleep-health', thumbnailUrl: '', fileSize: undefined, duration: undefined, tags: ['science', 'reference', 'health'], category: 'Science', language: ['English'], roleMapping: roleOptions, status: 'Published', version: 1, usageCount: 1, uploadedBy: 'Admin Neha', createdAt: '2026-03-01', updatedAt: '2026-03-01', description: 'External article on sleep health benefits.', metadata: { domain: 'sleepfoundation.org' } },
];

// ---------- Question Bank ----------
export type QuestionType = 'mcq' | 'multiselect' | 'truefalse' | 'subjective' | 'fillblank' | 'video-based' | 'image-based' | 'poll';
export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export type QuestionOption = {
  id: string;
  text: string;
  imageUrl?: string;
  videoUrl?: string;
  isCorrect: boolean;
  weightage?: number;
};

export type Question = {
  id: string;
  type: QuestionType;
  text: string;
  imageUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  options: QuestionOption[];
  correctAnswer?: string;
  difficulty: DifficultyLevel;
  tags: string[];
  category: string;
  explanation: string;
  explanationImageUrl?: string;
  partialScoring: boolean;
  negativeMarking: boolean;
  negativeMarkPercent: number;
  maxScore: number;
  estimatedSeconds: number;
  usedInPools: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const questionCategories = [
  'All', 'Product Knowledge', 'Science', 'Soft Skills', 'Sales', 'Compliance', 'Policy',
];

export const questions: Question[] = [
  { id: 'q1', type: 'mcq', text: 'Which mattress type is best recommended for back pain relief?', options: [{ id: 'q1-a', text: 'Memory Foam', isCorrect: false, weightage: 0 }, { id: 'q1-b', text: 'Orthopedic', isCorrect: true, weightage: 100 }, { id: 'q1-c', text: 'Coir', isCorrect: false, weightage: 0 }, { id: 'q1-d', text: 'Spring', isCorrect: false, weightage: 0 }], difficulty: 'Easy', tags: ['ortho', 'back-pain', 'product'], category: 'Product Knowledge', explanation: 'Orthopedic mattresses have targeted zone support for spinal alignment.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 30, usedInPools: ['pool-1'], createdAt: '2026-05-01', updatedAt: '2026-05-01', createdBy: 'Admin Priya' },
  { id: 'q2', type: 'mcq', text: 'What is the warranty period for Sleepwell Ortho Pro?', options: [{ id: 'q2-a', text: '5 years', isCorrect: false, weightage: 0 }, { id: 'q2-b', text: '7 years', isCorrect: false, weightage: 0 }, { id: 'q2-c', text: '10 years', isCorrect: true, weightage: 100 }, { id: 'q2-d', text: '15 years', isCorrect: false, weightage: 0 }], difficulty: 'Easy', tags: ['ortho', 'warranty'], category: 'Product Knowledge', explanation: 'Sleepwell Ortho Pro comes with a 10-year warranty.', partialScoring: false, negativeMarking: true, negativeMarkPercent: 25, maxScore: 10, estimatedSeconds: 20, usedInPools: ['pool-1'], createdAt: '2026-05-01', updatedAt: '2026-05-01', createdBy: 'Admin Ravi' },
  { id: 'q3', type: 'mcq', text: 'How many support zones does the Ortho Pro mattress have?', options: [{ id: 'q3-a', text: '3', isCorrect: false, weightage: 0 }, { id: 'q3-b', text: '5', isCorrect: true, weightage: 100 }, { id: 'q3-c', text: '7', isCorrect: false, weightage: 0 }, { id: 'q3-d', text: '9', isCorrect: false, weightage: 0 }], difficulty: 'Medium', tags: ['ortho', 'product'], category: 'Product Knowledge', explanation: 'The Ortho Pro features a 5-zone support system.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 25, usedInPools: ['pool-1'], createdAt: '2026-05-02', updatedAt: '2026-05-02', createdBy: 'Admin Priya' },
  { id: 'q4', type: 'multiselect', text: 'Which of the following are benefits of a latex mattress? (Select all that apply)', options: [{ id: 'q4-a', text: 'Eco-friendly', isCorrect: true, weightage: 33 }, { id: 'q4-b', text: 'Hypoallergenic', isCorrect: true, weightage: 33 }, { id: 'q4-c', text: 'Cheapest option', isCorrect: false, weightage: 0 }, { id: 'q4-d', text: 'Naturally cooling', isCorrect: true, weightage: 34 }], difficulty: 'Medium', tags: ['latex', 'benefits'], category: 'Product Knowledge', explanation: 'Latex mattresses are eco-friendly, hypoallergenic, and naturally cooling.', partialScoring: true, negativeMarking: false, negativeMarkPercent: 0, maxScore: 15, estimatedSeconds: 45, usedInPools: ['pool-2'], createdAt: '2026-05-03', updatedAt: '2026-05-03', createdBy: 'Admin Ravi' },
  { id: 'q5', type: 'multiselect', text: 'Which closing techniques are recommended in sales? (Select all that apply)', options: [{ id: 'q5-a', text: 'Assumptive close', isCorrect: true, weightage: 25 }, { id: 'q5-b', text: 'Urgency close', isCorrect: true, weightage: 25 }, { id: 'q5-c', text: 'Pressure close', isCorrect: false, weightage: 0 }, { id: 'q5-d', text: 'Summary close', isCorrect: true, weightage: 25 }, { id: 'q5-e', text: 'Choice close', isCorrect: true, weightage: 25 }], difficulty: 'Hard', tags: ['sales', 'closing'], category: 'Sales', explanation: 'Ethical closing techniques: assumptive, urgency, summary, and choice close.', partialScoring: true, negativeMarking: false, negativeMarkPercent: 0, maxScore: 20, estimatedSeconds: 60, usedInPools: ['pool-3'], createdAt: '2026-05-04', updatedAt: '2026-05-04', createdBy: 'Admin Neha' },
  { id: 'q6', type: 'truefalse', text: 'Orthopedic mattresses are recommended by doctors for spinal alignment.', options: [{ id: 'q6-t', text: 'True', isCorrect: true, weightage: 100 }, { id: 'q6-f', text: 'False', isCorrect: false, weightage: 0 }], correctAnswer: 'True', difficulty: 'Easy', tags: ['ortho', 'health'], category: 'Product Knowledge', explanation: 'Yes, orthopedic mattresses are designed with doctor-recommended support zones.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 5, estimatedSeconds: 15, usedInPools: ['pool-1', 'pool-2'], createdAt: '2026-05-05', updatedAt: '2026-05-05', createdBy: 'Admin Priya' },
  { id: 'q7', type: 'truefalse', text: 'Memory foam mattresses are suitable for all sleeping positions.', options: [{ id: 'q7-t', text: 'True', isCorrect: false, weightage: 0 }, { id: 'q7-f', text: 'False', isCorrect: true, weightage: 100 }], correctAnswer: 'False', difficulty: 'Medium', tags: ['memory-foam', 'sleeping-positions'], category: 'Science', explanation: 'Memory foam is best for side sleepers; stomach sleepers may need firmer support.', partialScoring: false, negativeMarking: true, negativeMarkPercent: 50, maxScore: 5, estimatedSeconds: 15, usedInPools: ['pool-2'], createdAt: '2026-05-06', updatedAt: '2026-05-06', createdBy: 'Admin Ravi' },
  { id: 'q8', type: 'subjective', text: 'Describe how you would handle a customer who complains about mattress firmness after purchase.', options: [], difficulty: 'Hard', tags: ['customer-handling', 'objection'], category: 'Soft Skills', explanation: 'Model answer: Empathize, explain break-in period, offer exchange if within policy.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 20, estimatedSeconds: 180, usedInPools: ['pool-3'], createdAt: '2026-05-07', updatedAt: '2026-05-07', createdBy: 'Admin Neha' },
  { id: 'q9', type: 'fillblank', text: 'The Latex Plus Natural mattress has a ___-year warranty.', options: [], correctAnswer: '12', difficulty: 'Easy', tags: ['latex', 'warranty'], category: 'Product Knowledge', explanation: 'The Latex Plus Natural comes with a 12-year warranty, the longest in the range.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 20, usedInPools: ['pool-2'], createdAt: '2026-05-08', updatedAt: '2026-05-08', createdBy: 'Admin Priya' },
  { id: 'q10', type: 'fillblank', text: 'Champions earn ___ XP for getting a UGC reel approved.', options: [], correctAnswer: '200', difficulty: 'Easy', tags: ['xp', 'ugc'], category: 'Policy', explanation: 'UGC reel approval earns 200 XP as per the XP rules.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 5, estimatedSeconds: 20, usedInPools: [], createdAt: '2026-05-09', updatedAt: '2026-05-09', createdBy: 'Admin Ravi' },
  { id: 'q11', type: 'video-based', text: 'Watch the video and answer: What is the primary benefit highlighted in the Ortho Pro demonstration?', videoUrl: 'https://cdn.sleepwell.com/videos/ortho-pro-deep-dive.mp4', options: [{ id: 'q11-a', text: 'Temperature regulation', isCorrect: false, weightage: 0 }, { id: 'q11-b', text: 'Spinal alignment and back pain relief', isCorrect: true, weightage: 100 }, { id: 'q11-c', text: 'Motion isolation', isCorrect: false, weightage: 0 }, { id: 'q11-d', text: 'Budget pricing', isCorrect: false, weightage: 0 }], difficulty: 'Medium', tags: ['ortho', 'video'], category: 'Product Knowledge', explanation: 'The video emphasizes spinal alignment as the core USP of Ortho Pro.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 15, estimatedSeconds: 300, usedInPools: ['pool-1'], createdAt: '2026-05-10', updatedAt: '2026-05-10', createdBy: 'Admin Priya' },
  { id: 'q12', type: 'image-based', text: 'Look at the product image below. Which tier does this mattress belong to?', imageUrl: '/images/products/ortho-pro.png', options: [{ id: 'q12-a', text: 'Value', isCorrect: false, weightage: 0 }, { id: 'q12-b', text: 'Mid-Range', isCorrect: false, weightage: 0 }, { id: 'q12-c', text: 'Premium', isCorrect: true, weightage: 100 }], difficulty: 'Easy', tags: ['product', 'identification'], category: 'Product Knowledge', explanation: 'Sleepwell Ortho Pro is in the Premium tier.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 30, usedInPools: ['pool-2'], createdAt: '2026-05-11', updatedAt: '2026-05-11', createdBy: 'Admin Ravi' },
  { id: 'q13', type: 'poll', text: 'Which product do your customers ask about most often?', options: [{ id: 'q13-a', text: 'Ortho Pro', isCorrect: false }, { id: 'q13-b', text: 'DreamLite Supreme', isCorrect: false }, { id: 'q13-c', text: 'Latex Plus Natural', isCorrect: false }, { id: 'q13-d', text: 'Spring Comfort Plus', isCorrect: false }], difficulty: 'Easy', tags: ['poll', 'market-research'], category: 'Sales', explanation: '', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 0, estimatedSeconds: 20, usedInPools: [], createdAt: '2026-05-12', updatedAt: '2026-05-12', createdBy: 'Admin Neha' },
  { id: 'q14', type: 'poll', text: 'How confident are you in explaining latex mattress benefits to customers?', options: [{ id: 'q14-a', text: 'Very confident', isCorrect: false }, { id: 'q14-b', text: 'Somewhat confident', isCorrect: false }, { id: 'q14-c', text: 'Not confident', isCorrect: false }], difficulty: 'Easy', tags: ['poll', 'self-assessment'], category: 'Sales', explanation: '', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 0, estimatedSeconds: 15, usedInPools: [], createdAt: '2026-05-13', updatedAt: '2026-05-13', createdBy: 'Admin Priya' },
  { id: 'q15', type: 'mcq', text: 'What is the primary material used in DreamLite Supreme?', options: [{ id: 'q15-a', text: 'Natural Latex', isCorrect: false, weightage: 0 }, { id: 'q15-b', text: 'Memory Foam with Cooling Gel', isCorrect: true, weightage: 100 }, { id: 'q15-c', text: 'Rebonded Foam', isCorrect: false, weightage: 0 }, { id: 'q15-d', text: 'Coir', isCorrect: false, weightage: 0 }], difficulty: 'Easy', tags: ['dreamlite', 'material'], category: 'Product Knowledge', explanation: 'DreamLite Supreme uses memory foam with a cooling gel layer.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 25, usedInPools: ['pool-2'], createdAt: '2026-05-14', updatedAt: '2026-05-14', createdBy: 'Admin Ravi' },
  { id: 'q16', type: 'mcq', text: 'Which technique helps address the "I need to think about it" objection?', options: [{ id: 'q16-a', text: 'Walk away technique', isCorrect: false, weightage: 0 }, { id: 'q16-b', text: 'Feel-Felt-Found method', isCorrect: true, weightage: 100 }, { id: 'q16-c', text: 'Ignore the objection', isCorrect: false, weightage: 0 }, { id: 'q16-d', text: 'Offer a discount immediately', isCorrect: false, weightage: 0 }], difficulty: 'Hard', tags: ['objection', 'sales'], category: 'Sales', explanation: 'Feel-Felt-Found: I understand how you feel; others felt the same way; here is what they found...', partialScoring: false, negativeMarking: true, negativeMarkPercent: 25, maxScore: 10, estimatedSeconds: 40, usedInPools: ['pool-3'], createdAt: '2026-05-15', updatedAt: '2026-05-15', createdBy: 'Admin Neha' },
  { id: 'q17', type: 'mcq', text: 'What does REM stand for in sleep science?', options: [{ id: 'q17-a', text: 'Rapid Eye Movement', isCorrect: true, weightage: 100 }, { id: 'q17-b', text: 'Relaxed Eye Monitoring', isCorrect: false, weightage: 0 }, { id: 'q17-c', text: 'Regular Eye Measurement', isCorrect: false, weightage: 0 }, { id: 'q17-d', text: 'Rest Eyelid Mode', isCorrect: false, weightage: 0 }], difficulty: 'Medium', tags: ['science', 'sleep-stages'], category: 'Science', explanation: 'REM (Rapid Eye Movement) is the sleep stage associated with dreaming.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 25, usedInPools: [], createdAt: '2026-05-16', updatedAt: '2026-05-16', createdBy: 'Admin Priya' },
  { id: 'q18', type: 'subjective', text: "A customer is comparing Sleepwell Ortho Pro with a competitor's orthopedic mattress at a lower price. How would you pitch Sleepwell?", options: [], difficulty: 'Hard', tags: ['competition', 'pitch', 'objection'], category: 'Sales', explanation: 'Focus on: brand trust, 10-year warranty, doctor endorsement, 5-zone support, after-sales service.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 25, estimatedSeconds: 240, usedInPools: ['pool-3'], createdAt: '2026-05-17', updatedAt: '2026-05-17', createdBy: 'Admin Ravi' },
  { id: 'q19', type: 'fillblank', text: 'The Sleepwell Spine Guard falls in the ___ tier.', options: [], correctAnswer: 'Mid-Range', difficulty: 'Easy', tags: ['spine-guard', 'tier'], category: 'Product Knowledge', explanation: 'Spine Guard is positioned in the Mid-Range tier.', partialScoring: false, negativeMarking: false, negativeMarkPercent: 0, maxScore: 5, estimatedSeconds: 15, usedInPools: [], createdAt: '2026-05-18', updatedAt: '2026-05-18', createdBy: 'Admin Neha' },
  { id: 'q20', type: 'multiselect', text: 'Which Indian languages is the Mattress Fundamentals module available in? (Select all)', options: [{ id: 'q20-a', text: 'Hindi', isCorrect: true, weightage: 50 }, { id: 'q20-b', text: 'English', isCorrect: true, weightage: 50 }, { id: 'q20-c', text: 'Tamil', isCorrect: false, weightage: 0 }, { id: 'q20-d', text: 'Telugu', isCorrect: false, weightage: 0 }], difficulty: 'Easy', tags: ['language', 'module'], category: 'Policy', explanation: 'Mattress Fundamentals 101 is available in Hindi and English.', partialScoring: true, negativeMarking: false, negativeMarkPercent: 0, maxScore: 10, estimatedSeconds: 30, usedInPools: [], createdAt: '2026-05-19', updatedAt: '2026-05-19', createdBy: 'Admin Priya' },
];

// ---------- Question Pools ----------
export type QuestionPool = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  questionIds: string[];
  usedInQuizzes: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const questionPools: QuestionPool[] = [
  { id: 'pool-1', name: 'Ortho Pro Quiz Pool', description: 'Questions covering Ortho Pro features, warranty, and benefits.', category: 'Product Knowledge', tags: ['ortho', 'premium'], questionIds: ['q1', 'q2', 'q3', 'q6', 'q11'], usedInQuizzes: ['comp-q1', 'comp-q2'], createdAt: '2026-05-15', updatedAt: '2026-05-20', createdBy: 'Admin Priya' },
  { id: 'pool-2', name: 'General Product Knowledge Pool', description: 'Mixed product questions across the Sleepwell range.', category: 'Product Knowledge', tags: ['general', 'product'], questionIds: ['q4', 'q6', 'q7', 'q9', 'q12', 'q15'], usedInQuizzes: ['comp-q3'], createdAt: '2026-05-16', updatedAt: '2026-05-22', createdBy: 'Admin Ravi' },
  { id: 'pool-3', name: 'Sales & Soft Skills Pool', description: 'Scenario-based questions for sales techniques and customer handling.', category: 'Sales', tags: ['sales', 'soft-skills', 'scenario'], questionIds: ['q5', 'q8', 'q16', 'q18'], usedInQuizzes: ['comp-q4'], createdAt: '2026-05-17', updatedAt: '2026-05-25', createdBy: 'Admin Neha' },
];

// ---------- Learning Components ----------
export type ComponentType = 'video' | 'pdf' | 'quiz' | 'reel' | 'poll' | 'survey' | 'assignment' | 'certificate';

export type LearningComponent = {
  id: string;
  type: ComponentType;
  label: string;
  category?: string;
  assetId?: string;
  poolId?: string;
  config: {
    mandatory: boolean;
    allowSkip: boolean;
    passingScore?: number;
    watchPercent?: number;
    pdfMustView?: boolean;
    maxAttempts?: number;
    timeLimitMinutes?: number;
  };
  completionCriteria: string;
};

export const learningComponents: LearningComponent[] = [
  { id: 'comp-v1', type: 'video', label: 'Mattress Fundamentals Video', assetId: 'a-v1', config: { mandatory: true, allowSkip: false, watchPercent: 80 }, completionCriteria: 'Watch at least 80% of the video' },
  { id: 'comp-v2', type: 'video', label: 'Ortho Pro Deep Dive Video', assetId: 'a-v2', config: { mandatory: true, allowSkip: false, watchPercent: 90 }, completionCriteria: 'Watch at least 90% of the video' },
  { id: 'comp-v3', type: 'video', label: 'Customer Handling Video', assetId: 'a-v3', config: { mandatory: true, allowSkip: false, watchPercent: 80 }, completionCriteria: 'Watch at least 80% of the video' },
  { id: 'comp-p1', type: 'pdf', label: 'Product Comparison PDF', assetId: 'a-p1', config: { mandatory: false, allowSkip: true, pdfMustView: true }, completionCriteria: 'Open and view the PDF document' },
  { id: 'comp-p2', type: 'pdf', label: 'Warranty Policy PDF', assetId: 'a-p2', config: { mandatory: true, allowSkip: false, pdfMustView: true }, completionCriteria: 'View the complete PDF document' },
  { id: 'comp-q1', type: 'quiz', label: 'Ortho Pro Assessment Quiz', poolId: 'pool-1', config: { mandatory: true, allowSkip: false, passingScore: 70, maxAttempts: 3, timeLimitMinutes: 15 }, completionCriteria: 'Score at least 70% in the quiz' },
  { id: 'comp-q2', type: 'quiz', label: 'Ortho Product Knowledge Quiz', poolId: 'pool-1', config: { mandatory: true, allowSkip: false, passingScore: 60, maxAttempts: 5, timeLimitMinutes: 10 }, completionCriteria: 'Score at least 60% in the quiz' },
  { id: 'comp-q3', type: 'quiz', label: 'General Product Quiz', poolId: 'pool-2', config: { mandatory: false, allowSkip: true, passingScore: 50, maxAttempts: 3, timeLimitMinutes: 12 }, completionCriteria: 'Score at least 50% in the quiz' },
  { id: 'comp-q4', type: 'quiz', label: 'Sales Skills Assessment', poolId: 'pool-3', config: { mandatory: true, allowSkip: false, passingScore: 75, maxAttempts: 2, timeLimitMinutes: 20 }, completionCriteria: 'Score at least 75% in the quiz' },
  { id: 'comp-r1', type: 'reel', label: 'Ortho Pro Reel', assetId: 'a-r1', config: { mandatory: false, allowSkip: true, watchPercent: 50 }, completionCriteria: 'Watch at least 50% of the reel' },
  { id: 'comp-po1', type: 'poll', label: 'Customer Preference Poll', config: { mandatory: false, allowSkip: true }, completionCriteria: 'Submit your poll response' },
  { id: 'comp-s1', type: 'survey', label: 'Post-Module Survey', config: { mandatory: false, allowSkip: true }, completionCriteria: 'Complete the post-module survey' },
  { id: 'comp-a1', type: 'assignment', label: 'Sales Pitch Assignment', config: { mandatory: true, allowSkip: false }, completionCriteria: 'Submit your assignment' },
  { id: 'comp-c1', type: 'certificate', label: 'Ortho Pro Expert Certificate', config: { mandatory: false, allowSkip: true }, completionCriteria: 'Complete all mandatory components' },
];

// ---------- Learning Templates ----------
export type TemplateSlot = {
  id: string;
  order: number;
  componentType: ComponentType;
  label: string;
  category?: string;
  mandatory: boolean;
  completionRule: string;
};

export type LearningTemplate = {
  id: string;
  name: string;
  description: string;
  category: string;
  slots: TemplateSlot[];
  usageCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const learningTemplates: LearningTemplate[] = [
  { id: 'tmpl-1', name: 'Video → Quiz → PDF', description: 'Standard learning flow: watch video, take quiz, read supporting document.', category: 'Product Knowledge', slots: [{ id: 'slot-1-1', order: 1, componentType: 'video', label: 'Instructional Video', mandatory: true, completionRule: 'Watch 80%' }, { id: 'slot-1-2', order: 2, componentType: 'quiz', label: 'Knowledge Check Quiz', mandatory: true, completionRule: 'Pass at 70%' }, { id: 'slot-1-3', order: 3, componentType: 'pdf', label: 'Reference Document', mandatory: false, completionRule: 'View PDF' }], usageCount: 4, createdAt: '2026-04-01', updatedAt: '2026-05-10', createdBy: 'Admin Priya' },
  { id: 'tmpl-2', name: 'PDF → Quiz', description: 'Read document, then test comprehension.', category: 'Compliance', slots: [{ id: 'slot-2-1', order: 1, componentType: 'pdf', label: 'Policy Document', mandatory: true, completionRule: 'View PDF' }, { id: 'slot-2-2', order: 2, componentType: 'quiz', label: 'Compliance Quiz', mandatory: true, completionRule: 'Pass at 80%' }], usageCount: 2, createdAt: '2026-04-05', updatedAt: '2026-04-20', createdBy: 'Admin Ravi' },
  { id: 'tmpl-3', name: 'Video → Video → Quiz → Survey', description: 'Two-part video series with quiz and feedback survey.', category: 'Sales', slots: [{ id: 'slot-3-1', order: 1, componentType: 'video', label: 'Part 1: Theory', mandatory: true, completionRule: 'Watch 75%' }, { id: 'slot-3-2', order: 2, componentType: 'video', label: 'Part 2: Application', mandatory: true, completionRule: 'Watch 75%' }, { id: 'slot-3-3', order: 3, componentType: 'quiz', label: 'Combined Assessment', mandatory: true, completionRule: 'Pass at 65%' }, { id: 'slot-3-4', order: 4, componentType: 'survey', label: 'Feedback Survey', mandatory: false, completionRule: 'Submit response' }], usageCount: 3, createdAt: '2026-04-10', updatedAt: '2026-05-01', createdBy: 'Admin Neha' },
  { id: 'tmpl-4', name: 'Reel → Poll → Quiz', description: 'Short reel engagement, poll for opinion, quiz for assessment.', category: 'Product Knowledge', slots: [{ id: 'slot-4-1', order: 1, componentType: 'reel', label: 'Product Reel', mandatory: true, completionRule: 'Watch 50%' }, { id: 'slot-4-2', order: 2, componentType: 'poll', label: 'Engagement Poll', mandatory: false, completionRule: 'Submit vote' }, { id: 'slot-4-3', order: 3, componentType: 'quiz', label: 'Product Quiz', mandatory: true, completionRule: 'Pass at 60%' }], usageCount: 1, createdAt: '2026-04-15', updatedAt: '2026-04-15', createdBy: 'Admin Priya' },
  { id: 'tmpl-5', name: 'Video → Assignment → Certificate', description: 'Advanced template: watch, submit assignment, earn certificate.', category: 'Sales', slots: [{ id: 'slot-5-1', order: 1, componentType: 'video', label: 'Masterclass Video', mandatory: true, completionRule: 'Watch 90%' }, { id: 'slot-5-2', order: 2, componentType: 'assignment', label: 'Practical Assignment', mandatory: true, completionRule: 'Submit assignment' }, { id: 'slot-5-3', order: 3, componentType: 'certificate', label: 'Completion Certificate', mandatory: false, completionRule: 'All above complete' }], usageCount: 1, createdAt: '2026-04-20', updatedAt: '2026-05-05', createdBy: 'Admin Ravi' },
];

// ---------- Sections ----------
export type SlotBinding = {
  slotId: string;
  componentId: string | null;
};

export type Section = {
  id: string;
  name: string;
  description: string;
  category?: string;
  templateId: string;
  slotBindings: SlotBinding[];
  status: 'Draft' | 'Review' | 'Published' | 'Archived';
  estimatedMinutes: number;
  tags: string[];
  language: string[];
  usageCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const sections: Section[] = [
  { id: 'sec-1', name: 'Mattress Fundamentals — Core Section', description: 'Core section covering mattress basics with video and quiz.', templateId: 'tmpl-1', slotBindings: [{ slotId: 'slot-1-1', componentId: 'comp-v1' }, { slotId: 'slot-1-2', componentId: 'comp-q2' }, { slotId: 'slot-1-3', componentId: 'comp-p1' }], status: 'Published', estimatedMinutes: 35, tags: ['mattress', 'basics'], language: ['Hindi', 'English'], usageCount: 2, createdAt: '2026-05-01', updatedAt: '2026-05-15', createdBy: 'Admin Priya' },
  { id: 'sec-2', name: 'Ortho Pro — Product Deep Dive', description: 'In-depth section on Ortho Pro features, with video and quiz.', templateId: 'tmpl-1', slotBindings: [{ slotId: 'slot-1-1', componentId: 'comp-v2' }, { slotId: 'slot-1-2', componentId: 'comp-q1' }, { slotId: 'slot-1-3', componentId: 'comp-p1' }], status: 'Published', estimatedMinutes: 50, tags: ['ortho', 'premium'], language: ['Hindi'], usageCount: 1, createdAt: '2026-05-05', updatedAt: '2026-05-20', createdBy: 'Admin Ravi' },
  { id: 'sec-3', name: 'Warranty & Compliance — Policy Section', description: 'Compliance section covering warranty policy and returns process.', templateId: 'tmpl-2', slotBindings: [{ slotId: 'slot-2-1', componentId: 'comp-p2' }, { slotId: 'slot-2-2', componentId: 'comp-q3' }], status: 'Published', estimatedMinutes: 20, tags: ['warranty', 'compliance'], language: ['Hindi', 'English'], usageCount: 3, createdAt: '2026-04-15', updatedAt: '2026-05-01', createdBy: 'Admin Neha' },
  { id: 'sec-4', name: 'Sales Pitch Mastery — Part 1 & 2', description: 'Two-video sales training with assessment and feedback.', templateId: 'tmpl-3', slotBindings: [{ slotId: 'slot-3-1', componentId: 'comp-v1' }, { slotId: 'slot-3-2', componentId: 'comp-v2' }, { slotId: 'slot-3-3', componentId: 'comp-q4' }, { slotId: 'slot-3-4', componentId: 'comp-s1' }], status: 'Review', estimatedMinutes: 60, tags: ['sales', 'pitch'], language: ['Hindi', 'English'], usageCount: 0, createdAt: '2026-05-20', updatedAt: '2026-05-28', createdBy: 'Admin Priya' },
  { id: 'sec-5', name: 'Reel Engagement — Ortho Series', description: 'Watch ortho reel, vote in poll, take product quiz.', templateId: 'tmpl-4', slotBindings: [{ slotId: 'slot-4-1', componentId: 'comp-r1' }, { slotId: 'slot-4-2', componentId: 'comp-po1' }, { slotId: 'slot-4-3', componentId: 'comp-q2' }], status: 'Draft', estimatedMinutes: 15, tags: ['reel', 'engagement', 'ortho'], language: ['Hindi'], usageCount: 0, createdAt: '2026-05-25', updatedAt: '2026-05-25', createdBy: 'Admin Ravi' },
  { id: 'sec-6', name: 'Advanced Sales Masterclass', description: 'Customer handling video, practical assignment, certificate.', templateId: 'tmpl-5', slotBindings: [{ slotId: 'slot-5-1', componentId: 'comp-v3' }, { slotId: 'slot-5-2', componentId: 'comp-a1' }, { slotId: 'slot-5-3', componentId: 'comp-c1' }], status: 'Draft', estimatedMinutes: 45, tags: ['sales', 'advanced', 'certificate'], language: ['Hindi', 'English'], usageCount: 0, createdAt: '2026-05-28', updatedAt: '2026-05-28', createdBy: 'Admin Neha' },
  { id: 'sec-7', name: 'Sleep Science Foundations', description: 'Science video + PDF reference, general product knowledge quiz.', templateId: 'tmpl-1', slotBindings: [{ slotId: 'slot-1-1', componentId: 'comp-v1' }, { slotId: 'slot-1-2', componentId: 'comp-q3' }, { slotId: 'slot-1-3', componentId: 'comp-p1' }], status: 'Published', estimatedMinutes: 40, tags: ['science', 'sleep'], language: ['English'], usageCount: 1, createdAt: '2026-04-20', updatedAt: '2026-05-10', createdBy: 'Admin Priya' },
  { id: 'sec-8', name: 'Customer Handling Essentials', description: 'Customer service video + compliance quiz for all champions.', templateId: 'tmpl-1', slotBindings: [{ slotId: 'slot-1-1', componentId: 'comp-v3' }, { slotId: 'slot-1-2', componentId: 'comp-q3' }, { slotId: 'slot-1-3', componentId: null }], status: 'Published', estimatedMinutes: 30, tags: ['customer', 'soft-skills'], language: ['Hindi', 'English'], usageCount: 2, createdAt: '2026-04-25', updatedAt: '2026-05-12', createdBy: 'Admin Ravi' },
];

// ---------- CMS Modules ----------
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type CMSModule = {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  sectionIds: string[];
  prerequisiteModuleIds: string[];
  targetSegment: TargetSegment;
  certification: boolean;
  certificateTemplateId?: string;
  xpReward: number;
  mandatory: boolean;
  status: 'Draft' | 'Review' | 'Published' | 'Scheduled' | 'Archived';
  tags: string[];
  language: string[];
  version: number;
  completionRate: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  createdBy: string;
};

export const cmsModules: CMSModule[] = [
  { id: 'mod-1', name: 'Mattress Fundamentals Program', description: 'Complete foundational training for all new champions covering mattress basics and compliance.', category: 'Product Knowledge', difficulty: 'Beginner', estimatedMinutes: 55, sectionIds: ['sec-1', 'sec-3'], prerequisiteModuleIds: [], targetSegment: { regions: ['All India'], tiers: ['All'], roles: roleOptions, languages: ['Hindi', 'English'], experienceLevel: ['New (0-3 months)'] }, certification: false, xpReward: 100, mandatory: true, status: 'Published', tags: ['mattress', 'onboarding', 'basics'], language: ['Hindi', 'English'], version: 2, completionRate: 78, createdAt: '2026-04-01', updatedAt: '2026-05-15', publishedAt: '2026-05-15', createdBy: 'Admin Priya' },
  { id: 'mod-2', name: 'Ortho Pro Specialist Certification', description: 'Advanced product training for Ortho Pro. Earn specialist certification on completion.', category: 'Product Knowledge', difficulty: 'Intermediate', estimatedMinutes: 70, sectionIds: ['sec-2', 'sec-7'], prerequisiteModuleIds: ['mod-1'], targetSegment: { regions: ['All India'], tiers: ['Gold', 'Silver'], roles: ['Sales Rep', 'Dealer'], languages: ['Hindi', 'English'], experienceLevel: ['Mid (3-12 months)', 'Veteran (1+ year)'] }, certification: true, xpReward: 200, mandatory: false, status: 'Published', tags: ['ortho', 'certification', 'specialist'], language: ['Hindi'], version: 1, completionRate: 61, createdAt: '2026-04-15', updatedAt: '2026-05-20', publishedAt: '2026-05-20', createdBy: 'Admin Ravi' },
  { id: 'mod-3', name: 'Sales Excellence Masterclass', description: 'High-impact sales training combining video, scenario practice, and customer handling.', category: 'Sales', difficulty: 'Advanced', estimatedMinutes: 105, sectionIds: ['sec-4', 'sec-6'], prerequisiteModuleIds: ['mod-1', 'mod-2'], targetSegment: { regions: ['All India'], tiers: ['Gold'], roles: ['Sales Rep', 'Field Manager'], languages: ['Hindi', 'English'], experienceLevel: ['Veteran (1+ year)'] }, certification: true, xpReward: 300, mandatory: false, status: 'Review', tags: ['sales', 'advanced', 'masterclass'], language: ['Hindi', 'English'], version: 1, completionRate: 0, createdAt: '2026-05-15', updatedAt: '2026-05-28', publishedAt: '', createdBy: 'Admin Neha' },
  { id: 'mod-4', name: 'Compliance & Policy Module', description: 'Mandatory compliance training covering warranty, returns, and governance policies.', category: 'Compliance', difficulty: 'Beginner', estimatedMinutes: 20, sectionIds: ['sec-3'], prerequisiteModuleIds: [], targetSegment: { regions: ['All India'], tiers: ['All'], roles: roleOptions, languages: languageOptions, experienceLevel: [...experienceOptions] }, certification: false, xpReward: 50, mandatory: true, status: 'Published', tags: ['compliance', 'warranty', 'mandatory'], language: ['Hindi', 'English'], version: 3, completionRate: 92, createdAt: '2026-03-01', updatedAt: '2026-06-01', publishedAt: '2026-03-15', createdBy: 'Admin Priya' },
  { id: 'mod-5', name: 'Customer Engagement Essentials', description: 'Customer handling, reel engagement, and soft skills training for field champions.', category: 'Soft Skills', difficulty: 'Beginner', estimatedMinutes: 45, sectionIds: ['sec-8', 'sec-5'], prerequisiteModuleIds: [], targetSegment: { regions: ['All India'], tiers: ['All'], roles: ['Sales Rep', 'Dealer'], languages: ['Hindi', 'English'], experienceLevel: [...experienceOptions] }, certification: false, xpReward: 120, mandatory: false, status: 'Draft', tags: ['customer', 'engagement', 'soft-skills'], language: ['Hindi', 'English'], version: 1, completionRate: 0, createdAt: '2026-05-25', updatedAt: '2026-05-28', publishedAt: '', createdBy: 'Admin Ravi' },
];

// ---------- Learning Paths ----------
export type LearningPathType = 'Onboarding' | 'Certification' | 'Advanced' | 'Seasonal';

export type LearningPath = {
  id: string;
  name: string;
  description: string;
  type: LearningPathType;
  moduleIds: string[];
  rules: {
    linearCompletion: boolean;
    minimumModules: number;
    allowSkipModules: boolean;
  };
  targetSegment: TargetSegment;
  estimatedHours: number;
  xpReward: number;
  status: 'Draft' | 'Published' | 'Archived';
  tags: string[];
  language: string[];
  completionRate: number;
  enrolledCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const learningPaths: LearningPath[] = [
  { id: 'path-1', name: 'New Champion Onboarding Journey', description: 'Complete 30-day onboarding program for all new Sleepwell champions. Covers basics, compliance, and customer skills.', type: 'Onboarding', moduleIds: ['mod-1', 'mod-4', 'mod-5'], rules: { linearCompletion: true, minimumModules: 3, allowSkipModules: false }, targetSegment: { regions: ['All India'], tiers: ['All'], roles: roleOptions, languages: ['Hindi', 'English'], experienceLevel: ['New (0-3 months)'] }, estimatedHours: 2.0, xpReward: 500, status: 'Published', tags: ['onboarding', 'new-champion', 'mandatory'], language: ['Hindi', 'English'], completionRate: 68, enrolledCount: 847, createdAt: '2026-04-01', updatedAt: '2026-05-15', createdBy: 'Admin Priya' },
  { id: 'path-2', name: 'Ortho Pro Champion Certification', description: 'Become a certified Ortho Pro specialist. Complete all modules and earn the Ortho Expert badge.', type: 'Certification', moduleIds: ['mod-1', 'mod-2'], rules: { linearCompletion: true, minimumModules: 2, allowSkipModules: false }, targetSegment: { regions: ['All India'], tiers: ['Gold', 'Silver'], roles: ['Sales Rep', 'Dealer'], languages: ['Hindi', 'English'], experienceLevel: ['Mid (3-12 months)', 'Veteran (1+ year)'] }, estimatedHours: 2.1, xpReward: 750, status: 'Published', tags: ['ortho', 'certification', 'specialist'], language: ['Hindi'], completionRate: 45, enrolledCount: 312, createdAt: '2026-04-20', updatedAt: '2026-05-20', createdBy: 'Admin Ravi' },
  { id: 'path-3', name: 'Advanced Sales Leadership Program', description: 'Elite program for Gold tier champions. Master advanced sales, get certified, and unlock premium XP.', type: 'Advanced', moduleIds: ['mod-2', 'mod-3'], rules: { linearCompletion: false, minimumModules: 1, allowSkipModules: true }, targetSegment: { regions: ['All India'], tiers: ['Gold'], roles: ['Sales Rep', 'Field Manager'], languages: ['Hindi', 'English'], experienceLevel: ['Veteran (1+ year)'] }, estimatedHours: 2.9, xpReward: 1000, status: 'Draft', tags: ['advanced', 'sales', 'leadership', 'gold-only'], language: ['Hindi', 'English'], completionRate: 0, enrolledCount: 0, createdAt: '2026-05-20', updatedAt: '2026-05-28', createdBy: 'Admin Neha' },
];

// ---------- Completion Rules ----------
export type RuleEntityType = 'module' | 'section' | 'path' | 'component';
export type RuleConditionType = 'watch_percent' | 'quiz_pass' | 'pdf_viewed' | 'mandatory_complete' | 'min_time';

export type RuleCondition = {
  id: string;
  type: RuleConditionType;
  label: string;
  category?: string;
  value: number;
  operator: 'all' | 'any';
};

export type CompletionRule = {
  id: string;
  name: string;
  entityType: RuleEntityType;
  entityId: string;
  entityName: string;
  conditions: RuleCondition[];
  conditionLogic: 'all' | 'any';
  xpTrigger: 'on_completion' | 'on_pass' | 'partial';
  certificateTrigger: boolean;
  active: boolean;
  naturalLanguageSummary: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
};

export const completionRules: CompletionRule[] = [
  { id: 'rule-1', name: 'Mattress Program Completion', entityType: 'module', entityId: 'mod-1', entityName: 'Mattress Fundamentals Program', conditions: [{ id: 'rc-1a', type: 'watch_percent', label: 'Video Watch %', value: 80, operator: 'all' }, { id: 'rc-1b', type: 'quiz_pass', label: 'Quiz Pass Score', value: 70, operator: 'all' }, { id: 'rc-1c', type: 'pdf_viewed', label: 'PDF Viewed', value: 1, operator: 'all' }], conditionLogic: 'all', xpTrigger: 'on_pass', certificateTrigger: false, active: true, naturalLanguageSummary: 'Champions must watch 80% of video AND pass quiz with 70% AND view the PDF.', createdAt: '2026-05-01', updatedAt: '2026-05-01', createdBy: 'Admin Priya' },
  { id: 'rule-2', name: 'Ortho Specialist Certification Rule', entityType: 'module', entityId: 'mod-2', entityName: 'Ortho Pro Specialist Certification', conditions: [{ id: 'rc-2a', type: 'watch_percent', label: 'Video Watch %', value: 90, operator: 'all' }, { id: 'rc-2b', type: 'quiz_pass', label: 'Quiz Pass Score', value: 75, operator: 'all' }, { id: 'rc-2c', type: 'mandatory_complete', label: 'All Mandatory Components', value: 1, operator: 'all' }], conditionLogic: 'all', xpTrigger: 'on_pass', certificateTrigger: true, active: true, naturalLanguageSummary: 'Must watch 90% of video AND score 75%+ in quiz AND complete all mandatory components to earn certificate.', createdAt: '2026-05-15', updatedAt: '2026-05-15', createdBy: 'Admin Ravi' },
  { id: 'rule-3', name: 'Sales Masterclass Rule', entityType: 'module', entityId: 'mod-3', entityName: 'Sales Excellence Masterclass', conditions: [{ id: 'rc-3a', type: 'quiz_pass', label: 'Quiz Pass Score', value: 75, operator: 'all' }, { id: 'rc-3b', type: 'mandatory_complete', label: 'Mandatory Components', value: 1, operator: 'all' }, { id: 'rc-3c', type: 'min_time', label: 'Minimum Time (minutes)', value: 60, operator: 'all' }], conditionLogic: 'all', xpTrigger: 'on_pass', certificateTrigger: true, active: true, naturalLanguageSummary: 'Must pass quiz at 75%, complete all mandatory items, and spend at least 60 minutes in the module.', createdAt: '2026-05-20', updatedAt: '2026-05-20', createdBy: 'Admin Neha' },
  { id: 'rule-4', name: 'Compliance Module Rule', entityType: 'module', entityId: 'mod-4', entityName: 'Compliance & Policy Module', conditions: [{ id: 'rc-4a', type: 'pdf_viewed', label: 'PDF Viewed', value: 1, operator: 'all' }, { id: 'rc-4b', type: 'quiz_pass', label: 'Quiz Pass Score', value: 80, operator: 'all' }], conditionLogic: 'all', xpTrigger: 'on_completion', certificateTrigger: false, active: true, naturalLanguageSummary: 'Must view the policy PDF AND score 80%+ in compliance quiz.', createdAt: '2026-03-15', updatedAt: '2026-03-15', createdBy: 'Admin Priya' },
  { id: 'rule-5', name: 'Onboarding Path Completion', entityType: 'path', entityId: 'path-1', entityName: 'New Champion Onboarding Journey', conditions: [{ id: 'rc-5a', type: 'mandatory_complete', label: 'All 3 Modules Complete', value: 1, operator: 'all' }], conditionLogic: 'all', xpTrigger: 'on_completion', certificateTrigger: false, active: true, naturalLanguageSummary: 'Complete all 3 modules in sequence to finish the onboarding journey.', createdAt: '2026-04-01', updatedAt: '2026-04-01', createdBy: 'Admin Ravi' },
  { id: 'rule-6', name: 'Section Video Rule', entityType: 'section', entityId: 'sec-1', entityName: 'Mattress Fundamentals — Core Section', conditions: [{ id: 'rc-6a', type: 'watch_percent', label: 'Video Watch %', value: 80, operator: 'all' }, { id: 'rc-6b', type: 'quiz_pass', label: 'Quiz Pass Score', value: 70, operator: 'any' }], conditionLogic: 'any', xpTrigger: 'partial', certificateTrigger: false, active: true, naturalLanguageSummary: 'Watch 80% of video OR pass quiz at 70% — partial XP awarded per condition met.', createdAt: '2026-05-01', updatedAt: '2026-05-01', createdBy: 'Admin Neha' },
];
