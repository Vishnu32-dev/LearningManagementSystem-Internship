# Sleepwell Champion LMS — Admin Dashboard Context File

> **Purpose**: This document provides complete context about the Sleepwell Champion LMS Admin Dashboard for AI-assisted development. It covers the architecture, tech stack, design system, all pages/components, data models, types, routing, and the Admin ↔ Champion workflow.

---

## 1. Project Overview

**Project Name**: Sleepwell Champion LMS Admin Dashboard  
**Description**: A web-based admin dashboard for managing the Sleepwell Champion Learning Management System. Admins manage learning content, product catalogs, reels, UGC moderation, assessments/rewards, analytics, and settings. The dashboard interacts with a companion **Champion App** (mobile) used by field sales champions.  
**No Authentication**: Login/signup is handled by the existing Sleepwell portal. This dashboard is embedded/integrated into that portal and assumes the user is already authenticated as a Super Admin.

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 16** (App Router, React 19, TypeScript) |
| Styling | **Tailwind CSS v4** + custom Sleepwell design tokens in CSS variables |
| UI Library | **shadcn/ui** (new-york style, 47 components) |
| Icons | **lucide-react** (v0.525+) |
| Charts | **recharts** (v2.15+) with shadcn/ui Chart wrappers |
| Fonts | **Plus Jakarta Sans** (body), **DM Serif Display** (headings) — loaded via next/font/google |
| State Management | **React useState** only (no Redux/Zustand currently used) |
| Database | **Prisma + SQLite** (scaffolded but NOT actively used — all data is mock) |
| Package Manager | **Bun** |
| Build Output | Next.js standalone mode |
| Reverse Proxy | **Caddy** (port 81 → :3000) |

### Key Dependencies (from package.json)
- `next` ^16.1.1
- `react` ^19.0.0, `react-dom` ^19.0.0
- `recharts` ^2.15.4
- `@radix-ui/*` (full suite for shadcn components)
- `framer-motion` ^12.23.2
- `z-ai-web-dev-sdk` ^0.0.17 (AI integration capability)
- `zustand` ^5.0.6 (installed but unused)
- `sharp` ^0.34.3 (image processing)
- `zod` ^4.0.2, `react-hook-form` ^7.60.0 (form validation)

---

## 3. Project Structure

```
/home/z/my-project/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── components.json                    # shadcn/ui config
├── Caddyfile                          # Caddy reverse proxy config
├── prisma/
│   └── schema.prisma                  # SQLite DB schema (User + Post scaffold only)
├── db/
│   └── custom.db                      # SQLite database file
├── public/
│   ├── robots.txt
│   ├── logo.svg
│   └── images/products/              # 8 AI-generated product images
│       ├── ortho-pro.png
│       ├── dreamlite.png
│       ├── spine-guard.png
│       ├── latex-plus.png
│       ├── spring-comfort.png
│       ├── dignity.png
│       ├── regal.png
│       └── navbharat.png
├── upload/                            # Reference files
│   ├── lms_v2.0.html                 # Original LMS portal HTML (design reference)
│   └── Sleepwell Champion LMS Documentation.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (fonts + Toaster)
│   │   ├── page.tsx                   # SPA entry — sidebar + page switcher
│   │   ├── globals.css                # Tailwind + Sleepwell design tokens
│   │   └── api/
│   │       └── route.ts              # Minimal GET /api endpoint (placeholder)
│   ├── components/
│   │   ├── admin/                     # All admin dashboard page components
│   │   │   ├── sidebar.tsx           # Collapsible dark navy sidebar
│   │   │   ├── data.ts              # ALL mock data + TypeScript types
│   │   │   ├── dashboard-overview.tsx
│   │   │   ├── home-management.tsx
│   │   │   ├── learning-modules.tsx
│   │   │   ├── assessments-rewards.tsx
│   │   │   ├── product-catalog.tsx
│   │   │   ├── reel-management.tsx
│   │   │   ├── ugc-moderation.tsx
│   │   │   ├── video-library.tsx
│   │   │   ├── champions.tsx
│   │   │   ├── notifications.tsx
│   │   │   ├── analytics.tsx
│   │   │   ├── settings.tsx
│   │   │   └── workflow-page.tsx
│   │   └── ui/                        # 47 shadcn/ui components
│   ├── hooks/
│   │   ├── use-mobile.ts             # useIsMobile() — 768px breakpoint
│   │   └── use-toast.ts              # Toast notification system
│   └── lib/
│       ├── utils.ts                  # cn() utility (clsx + tailwind-merge)
│       └── db.ts                     # Prisma client singleton
```

---

## 4. Architecture Pattern

### SPA with Client-Side Routing (No File-System Routes)

The entire app runs on a single route (`/`). Navigation is handled via `useState<PageId>` in `src/app/page.tsx`:

```typescript
type PageId = 'dashboard' | 'home' | 'learning' | 'assessments' | 'products' | 'reels' | 'ugc' | 'videos' | 'champions' | 'notifications' | 'analytics' | 'settings' | 'workflow';

// In page.tsx:
const [activePage, setActivePage] = useState<PageId>('dashboard');

const renderPage = () => {
  switch (activePage) {
    case 'dashboard': return <DashboardOverview />;
    case 'home': return <HomeManagement />;
    case 'videos': return <VideoLibrary />;
    case 'champions': return <Champions />;
    case 'notifications': return <Notifications />;
    // ... etc
  }
};
```

### Layout Structure
- **Sidebar** (left, collapsible, dark navy `#1A2744`)
- **Top Header Bar** (breadcrumb + notification bell + user avatar)
- **Main Content** (renders the active page component)

### State Management
- All state is **local** within each page component via `useState`
- No global state management (Zustand is installed but unused)
- Each page manages its own copy of the mock data
- Toast notifications via `useToast()` hook from shadcn

---

## 5. Design System

### Color Palette (CSS Variables in globals.css)

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` / `sw-cream` | `#FEFBF4` | Page background (warm cream) |
| `--foreground` / `sw-navy` | `#1A2744` | Primary text (dark navy) |
| `--primary` / `sw-green` | `#5E9A64` | Primary actions, buttons, accents |
| `--secondary` / `sw-green-light` | `#E6F2E8` | Secondary backgrounds |
| `--accent` / `sw-gold-light` | `#FFF6DC` | Accent backgrounds |
| `--accent-foreground` / `sw-gold` | `#C49A2A` | Accent text, XP highlights |
| `--muted` / `sw-card-alt` | `#F5EFE3` | Muted backgrounds |
| `--muted-foreground` / `sw-text-muted` | `#7A8599` | Secondary/muted text |
| `--card` / `sw-card` | `#FFF8ED` | Card backgrounds (warm white) |
| `--border` / `sw-border` | `#E8E0D4` | Borders, dividers |
| `--destructive` / `sw-red` | `#D45B5B` | Errors, rejections, critical |
| `--chart-2` / `sw-blue` | `#6BA5C4` | Info, blue accents |
| `sw-purple` | `#8B5FBF` | Purple accents |
| `sw-navy-mid` | `#2D3E5F` | Sidebar hover, mid-tone navy |
| `sw-green-dark` | `#3D6B42` | Green text on light green |
| `sw-blue-light` | `#E1EFF6` | Blue light background |
| `sw-navy-light` | `#4A5E80` | Light navy |

### Status Badge CSS Classes

| Class | Background | Text Color | Use For |
|-------|-----------|------------|---------|
| `.badge-draft` | `#F5EFE3` | `#7A8599` | Draft status |
| `.badge-pending` | `#FFF6DC` | `#C49A2A` | Pending review |
| `.badge-review` | `#E1EFF6` | `#6BA5C4` | Under review |
| `.badge-approved` | `#E6F2E8` | `#5E9A64` | Approved |
| `.badge-published` | `#5E9A64` | `#FFFFFF` | Published (green solid) |
| `.badge-archived` | `#7A8599` | `#FFFFFF` | Archived (gray solid) |
| `.badge-rejected` | `#FDE8E8` | `#D45B5B` | Rejected |
| `.badge-critical` | `#D45B5B` | `#FFFFFF` | Critical urgency |
| `.badge-important` | `#C49A2A` | `#FFFFFF` | Important urgency |
| `.badge-informational` | `#6BA5C4` | `#FFFFFF` | Informational |

### Typography
- **Body**: Plus Jakarta Sans (300-800 weights)
- **Headings**: DM Serif Display (400 weight)
- **Font sizes**: Follows a scale from 8px (mini labels) to 2xl (page titles)

### Component Styling Patterns
- Cards: `bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md`
- Buttons: `rounded-[10px]` with green/white/red variants
- Inputs: `bg-white border-[#E8E0D4] rounded-[10px]`
- Badges: `rounded-full text-[10px] font-semibold` with CSS class colors
- Sidebar: `bg-[#1A2744] text-[#E8E0D4]`, active: `bg-[#5E9A64] text-white`
- All metrics use `MiniMetric` pattern: `bg-[#F5EFE3] rounded-[8px] px-2 py-1.5 text-center`

### Custom Scrollbar
```css
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #E8E0D4; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: #7A8599; }
```

---

## 6. All Pages — Detailed Breakdown

### 6.1 Dashboard Overview (`dashboard-overview.tsx`)

**Purpose**: High-level overview of the entire LMS portal.

**Components**:
- **6 Metric Cards** (grid 3 cols):
  - Total Champions: 2,847 (+12%)
  - Active Modules: 42 (+3)
  - Completion Rate: 73.5% (+5.2%)
  - Avg XP: 1,240 (+8%)
  - Reels Published: 186 (+24)
  - UGC Pending: 34 (Needs review)
- **Bar Chart**: Learning Engagement — modules completed per week (8 weeks)
- **Line Chart**: Champion Activity — daily active users (Mon-Sun)
- **Pie Chart**: Content Status — Published (128), Draft (45), In Review (22), Archived (18)
- **Activity Feed**: 8 recent activities with avatars
- **Quick Actions**: 4 buttons (Add Module, Upload Reel, Review UGC, View Analytics)

**Data Sources**: `dashboardMetrics`, `weeklyModulesCompleted`, `dailyActiveUsers`, `contentStatusBreakdown`, `recentActivity`

---

### 6.2 Home Management (`home-management.tsx`)

**Purpose**: Manage the Champion app's home screen content.

**Tabs**:
1. **Recommendations Table** (6 items):
   - Fields: Title, Category, Priority (High/Medium/Low), Target Group, Scheduled Date, Expiry, Status (Active/Scheduled/Expired/Draft)
   - CRUD with Add/Edit dialog
   - Target segment support (regions, tiers, roles, languages, experience)
   - CTA label, linked content, banner image fields
2. **Urgent Videos Table** (5 items):
   - Fields: Title, Video Source, Urgency Level (Critical/Important/Informational), Pin Status, Scheduled Visibility, Status (Live/Scheduled/Expired)
   - CRUD with Add/Edit dialog
   - Pin toggle functionality
   - Acknowledge required, auto-dismiss, notification push options
   - Target segment support

**Data Sources**: `recommendations`, `urgentVideos`

---

### 6.3 Learning Modules (`learning-modules.tsx`)

**Purpose**: Manage learning content lifecycle.

**Features**:
- Category filter bar (All, Product Knowledge, Science, Soft Skills, Sales, Compliance)
- Search input
- Modules table (10 items) with columns: Title, Category, Type, XP Reward, Status, Completion Rate
- **Status Workflow**: Draft → Review → Published → Scheduled → Archived
- Add/Edit dialog with fields: Title, Category, Type (Video/PDF/Quiz/Mixed), XP Reward, Description, Video URL, PDF, Quiz linkage
- Status change actions (move to next/previous status)
- Target segment support, mandatory flag, ordering, language, video/quiz ID linking, versioning, thumbnail override

**Data Sources**: `learningModules`, `moduleCategories`

---

### 6.4 Assessments & Rewards (`assessments-rewards.tsx`)

**Purpose**: Manage assessments and XP/reward rules.

**Tabs**:
1. **Assessments Table** (8 items):
   - Fields: Title, Type (Quiz/Flashcard/MCQ/Scenario), Module, Questions Count, Pass %, XP Reward, Status (Active/Draft/Archived)
   - Add/Edit assessment dialog
   - Advanced settings: retry policy, cooldown, timer, shuffle, show answers after, XP trigger, certificate, availability window
2. **XP Rules Table** (10 items):
   - Fields: Action, XP Points, Reward Points, Frequency, Active toggle
   - Example rules: "Complete a learning module" (+50 XP), "Submit a UGC reel" (+100 XP), "Get UGC reel approved" (+200 XP)
   - Bonus multiplier with start/end date support
3. **Reward Catalog** (5 items):
   - Fields: Name, Description, Point Cost, Stock Limit, Stock Remaining, Category, Active toggle

**Data Sources**: `assessments`, `xpRules`, `rewardCatalog`

---

### 6.5 Product Catalog (`product-catalog.tsx`)

**Purpose**: Manage Sleepwell product catalog with images.

**Features**:
- Category filter bar (All, Orthopedic, Memory Foam, Latex, Spring, Pocket Spring, Foam, Coir)
- Search input
- **Product Card Grid** (8 items, responsive 1/2/3 cols):
  - **Image Gallery** at top:
    - Full-width image display
    - Left/right navigation arrows (hover-visible) for multiple images
    - Dot indicators for image position
    - Image count badge (top-right)
    - Edit/Delete overlay buttons (hover-visible, top-left)
  - Product info: Name, Category, Description (2-line clamp)
  - Tier badge (Premium gold / Mid-Range blue / Value green)
  - Status badge (Active/Draft/Discontinued)
  - Price Range + Firmness grid
  - Expandable details section:
    - Selling Pitch
    - Features list (bullet points)
    - Benefits list (bullet points)
    - Thumbnail strip (all images, click to navigate)
    - Tags
- **Add/Edit Dialog**:
  - **Image Upload Section** at top:
    - 3-column grid preview of uploaded images
    - Hover-to-reveal delete button on each image
    - Image numbering overlay
    - Click-to-browse upload area (PNG, JPG, WEBP)
    - Hidden file input, multiple selection
    - Images stored as base64 data URLs in state
  - Form fields: Name, Category, Tier, Price Range, Firmness, Description, Selling Pitch, Features (comma-separated), Benefits (comma-separated), Tags (comma-separated), Status

**Data Sources**: `products`, `productCategories`

---

### 6.6 Reel Management (`reel-management.tsx`)

**Purpose**: Manage the lifecycle of short-form video reels (9:16 portrait only).

**Features**:
- Status filter bar with counts: All, Draft, Pending, Approved, Published, Scheduled, Archived
- Search input
- Reels table (10 items): Title, Category, Language, Tags, Scheduled Date, Expires At, Status, Views
- **Status Lifecycle**: Draft → Pending → Approved → Published → Scheduled → Archived
- Upload/Edit dialog: Title, Category, Language, Tags, Scheduled Date
- Status transition actions
- Target segment support
- Video ID linking to Video Library

**Data Sources**: `reels`, `reelCategories`

---

### 6.7 UGC Moderation (`ugc-moderation.tsx`)

**Purpose**: Review and moderate user-generated content submitted by champions.

**Features**:
- **Stats Cards** (4): Pending Review, Under Review, Approved, Rejected
- **3 Tabs**:
  1. **Pending Review** (card grid):
     - Each card shows: Video thumbnail, Title, Status badge, Champion name + avatar, Region, Date
     - Language + Tags preview on card
     - "Review" button + "Reject" button
  2. **Approved** (table): Approved items with timestamps and review scores
  3. **Rejected** (table): Rejected items with timestamps and rejection reasons
  4. **History** (table): All items with timestamps and full details
- **Review Dialog** (detailed):
  1. **Video Player**: HTML5 `<video>` element with controls, plays the champion's uploaded video
  2. **Video Info**: Title, Champion name, Region, Date
  3. **Editable Language**: shadcn `Select` dropdown with 10 Indian languages
  4. **Editable Tags**: Removable badges + search/type-to-add input with autocomplete
  5. **Review Parameters** (6 sliders, 1-10 scale): Brand Compliance, Product Accuracy, Video Quality, Language Appropriateness, Competitive Claims, Legal Compliance
  6. **Action Buttons**: Approve, Save Changes, Reject
- **Reject Dialog**: Shows video title + champion, textarea for rejection reason

**Data Sources**: `ugcSubmissions`, `ugcLanguages`, `ugcTagOptions`

---

### 6.8 Video Library (`video-library.tsx`)

**Purpose**: Centralized video asset management — all videos (16:9 landscape and 9:16 portrait reels) in one place.

**Features**:
- **Stats Row** (5 cards): Total Videos, Ready, Processing, Error, 9:16 Reels count
- **Filter Bar**: Search (by title/tags), Status filter (All/Ready/Processing/Uploading/Error), Aspect Ratio filter (All/16:9/9:16), Sort (Recent/Duration/Size/Most Used)
- **Video Table** (13 columns): Checkbox, Thumbnail, Title/Tags, Duration, Resolution, Aspect Ratio, Source, Size, Language, Status, Usage, Uploaded By, Actions
- **Bulk Operations**: Select all checkbox, Bulk Archive, Bulk Tag, Bulk Delete with confirmation dialogs
- **Upload Dialog**: 4-phase upload simulation (idle → uploading → processing → ready) with progress bar
- **Video Details Dialog**: Full metadata grid (16+ fields), tags display, delete protection warning for in-use videos, Replace Video button
- **Delete Dialog**: Prevents deletion of videos with `usageCount > 0`
- **Status Badges**: ready (green), processing (yellow), uploading (blue), error (red)
- **Helper Functions**: `formatDuration()`, `formatFileSize()`

**Data Sources**: `videoAssets`, `VideoAsset` type

---

### 6.9 Champions (`champions.tsx`)

**Purpose**: Manage and monitor champion accounts with detailed profiles and XP management.

**Features**:
- **Stats Row** (4 cards): Total Champions, Active Champions, At Risk, Avg XP
- **Filter Bar**: Search (name/email), Region select, Tier select, Status select (Active/Inactive/Suspended), Risk Only toggle (Switch)
- **Champions Table** (10 columns): Avatar+Name/Email, Region/Role, Tier badge, Level badge, XP, Modules (done/in progress), Login Streak (with fire emoji for >7), Status badge, Risk flag, Actions dropdown
- **Champion Profile Dialog** (max-w-4xl, ScrollArea):
  - Profile header with avatar, status badge, risk badge, contact info (email, phone, region, tier, level, join date, last active)
  - Key metrics row (6 cards): Total XP, This Month XP, Modules Done, Assessments, UGC (Submissions/Approved), Login Streak
  - **XP Trend Chart** (Recharts LineChart) using `championXPWeekly` data
  - **Module Progress** cards with progress bars and status badges
  - **Activity Timeline** with color-coded dots per action type
  - **XP Adjustment section** (inline in profile): amount input + mandatory reason + audit-logged warning
  - Action buttons: Suspend/Activate, Reset Password
- **Adjust XP Dialog** (standalone): champion info, amount input, reason textarea, audit warning
- **Handlers**: `handleAdjustXp()` (validates amount ≠ 0, XP ≥ 0, mandatory reason), `handleToggleStatus()`, `handleResetPassword()`, `handleExportCSV()` (generates real CSV download)
- **Badge Helper Maps**: tierBadgeClass, levelBadgeClass, statusBadgeClass, moduleStatusBadge, actionDotColor

**Data Sources**: `champions`, `Champion` type, `championActivityTimeline`, `championXPWeekly`, `championModuleProgress`, `regionOptions`, `tierOptions`, `roleOptions`

---

### 6.10 Notifications (`notifications.tsx`)

**Purpose**: Manage notification templates, broadcast messages, and view delivery history.

**3-Tab Layout**:

**Tab 1 — Templates**:
- **Variable Reference Card**: 8 template variables (`{{champion_name}}`, `{{module_title}}`, `{{xp_earned}}`, `{{badge_name}}`, `{{rejection_reason}}`, `{{days_remaining}}`, `{{scheduled_date}}`, `{{region_name}}`)
- **Templates Table** (8 items): Columns: Name, Trigger Event, Channel, Message Template, Active (Switch), Notice Days, Frequency Cap, Actions (Edit/Delete)
- **Add/Edit Template Dialog**: Form with Name, Trigger Event (dropdown from 14 trigger events), Channel (Push/In-app/Both), Message Template (textarea with variable hint), Advance Notice Days, Frequency Cap, Active toggle

**Tab 2 — Broadcast**:
- **Broadcast Table** (4 items): Columns: Title, Message, Target Segment, Delivery Type, Destination, Scheduled At, Status, Sent At, Recipients, Delivery Rate, Actions
- **Delivery Type**: Toggle buttons for In-App, Push, Both — each with distinct color styling
- **Destination Selector**: Dropdown with 13 predefined destinations + Custom deep link option with text input and preview
- **Predefined Destinations**: Home Banner, App-wide Alert, Leaderboard Page, Profile - XP Dashboard, Profile - Level Badge, UGC Gallery - My Submissions, Urgent Video Section, Learning Module, Assessment Page, Product Catalog Page, Reels Feed, Notification Center, Custom Deep Link
- **Custom Destination**: When "Custom" is selected, shows a text input field for entering custom deep link URLs (e.g., `/modules/ortho-pro`, `/reels/123`, `/profile/badges`) with gold-themed styling and preview
- **Delivery Stats Card**: Shown for Sent broadcasts, displays delivery details per broadcast (sent at, delivery type, destination, recipients, delivery rate with progress bar, delivered/failed counts)
- **Duplicate Function**: Each broadcast row has a Duplicate button (Copy icon) that:
  - Pre-fills the broadcast dialog with all original data
  - Appends "(Copy)" to the title
  - Sets status to Draft, clears schedule
  - Switches to Broadcast tab
  - Opens dialog with "Duplicate & Edit Broadcast" title
  - Shows blue info banner: "This is a copy of an existing notification. Edit as needed, then send or schedule it."
  - Handles custom destinations correctly (detects if the destination is a custom value vs a preset option)

**Tab 3 — History**:
- **7 Stats Cards**: Total Sent, Delivered, Partial, Failed, Avg Delivery %, Avg Open Rate %, Total Recipients
- **Filters**: Search input, Type filter (All/Template/Broadcast), Status filter (All/Delivered/Partial/Failed)
- **History Table** (8 items): Columns: Title+Message, Type (badge), Channel (badge), Destination (with Navigation icon), Sent At, Recipients, Delivery Rate (colored progress bar), Open Rate (purple progress bar), Status (badge), Actions
- **Duplicate from History**: Each history row has a "Duplicate" button that:
  - Converts the history item's channel (Push/In-App/Both) to the broadcast form's deliveryType format
  - Pre-fills the broadcast dialog with all original data
  - Appends "(Copy)" to the title
  - Sets status to Draft, clears schedule
  - Switches to Broadcast tab and opens the dialog
  - Handles custom destinations with smart detection
  - Shows "Duplicate & Edit Broadcast" dialog title with info banner

**Broadcast Dialog Modes**:
- **New**: Title "Send Broadcast", empty form, button text "Create" or "Send Now"
- **Edit**: Title "Edit Broadcast", pre-filled with existing data, button text "Update"
- **Duplicate**: Title "Duplicate & Edit Broadcast", pre-filled with copy of data, blue info banner at top, button text "Create" or "Send Now"

**Data Sources**: `notificationTemplates`, `broadcastNotifications`, `notificationHistory`, `notificationDestinationOptions`, `regionOptions`, `tierOptions`, `roleOptions`

---

### 6.11 Analytics (`analytics.tsx`)

**Purpose**: Data analytics across all LMS modules.

**4 Tabs**:
1. **Learning**:
   - Module completion rates (bar chart)
   - Quiz pass rates (bar chart)
   - Time spent per module (bar chart)
   - Progress bars for individual modules
2. **Reels**:
   - Top performing reels (views/likes/shares table)
   - Engagement trends
3. **Catalog**:
   - Product view counts (bar chart)
   - Search trends (bar chart)
   - Pitch effectiveness metrics
4. **Champions**:
   - XP distribution across ranges (0-200, 201-500, 501-1000, 1001-2000, 2001+)
   - Regional performance (North/South/West/East: active champions, avg XP, completion rate)
   - Leaderboard snapshot (top 5 with rank, name, XP, region, badges)

**Data Sources**: `moduleCompletionRates`, `quizPassRates`, `timeSpentPerModule`, `topPerformingReels`, `productViewCounts`, `searchTrends`, `xpDistribution`, `regionalPerformance`, `leaderboardSnapshot`

---

### 6.12 Settings (`settings.tsx`)

**Purpose**: Role management, governance, and audit logging.

**3 Sections**:
1. **Role Management** (5 roles):
   - Super Admin: Full access (9 modules), 2 users
   - Content Admin: Learning + Assessments + Reels + UGC, 5 users
   - Product Admin: Products + Reels, 4 users
   - Review Admin: UGC + Reels, 8 users
   - Analytics Admin: Analytics only, 6 users
2. **Governance Rules** (8 rules with toggle):
   - e.g., "All UGC content must be reviewed before publishing", "Champion data retention: 2 years after deactivation"
3. **Audit Trail** (10 entries, searchable):
   - Timestamp, User, Action (Published/Approved/Created/Rejected/Updated/Archived/Added/Role Change), Target, Details

**Data Sources**: `roles`, `governanceRules`, `auditLog`

---

### 6.13 Workflow Page (`workflow-page.tsx`)

**Purpose**: Visual reference showing how the Admin Dashboard and Champion App interact end-to-end. Used for senior developer review.

**Components**:
- **Legend Bar**: Icons for Admin Dashboard (monitor), Champion App (phone), Data Flow (arrow), Two-way Sync (bidirectional arrow)
- **System Architecture Overview**: Dark navy gradient card showing Admin Dashboard modules on left, Champion App screens on right, Shared Data Layer in center with "Real-time sync"
- **6 Expandable Workflow Sections** (accordion-style):
  1. Learning Module Lifecycle (4 steps)
  2. UGC Content Submission & Moderation (3 steps)
  3. Reel Management & Engagement (3 steps)
  4. Assessment & Rewards Flow (2 steps)
  5. Product Catalog & Discovery (2 steps)
  6. Home Management & Recommendations (2 steps)

**Visual Elements**:
- `AdminScreen` component: Browser-like frame with traffic light dots, accent border top
- `ChampionScreen` component: Phone-like frame with notch at top, bottom tab bar (Home, Learn, Reels, Catalog, Board)
- `FlowArrow` component: Directional arrows (right/down) with action labels
- `StepNumber` component: Numbered circle with progress line
- `MiniMetric` component: Small stat boxes

---

## 7. Data Models & TypeScript Types

All types are defined in `src/components/admin/data.ts`.

### 7.1 TargetSegment
```typescript
type TargetSegment = {
  regions: string[];
  tiers: string[];
  roles: string[];
  languages: string[];
  experienceLevel: string[];
};
```

### 7.2 Recommendation
```typescript
type Recommendation = {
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
```

### 7.3 UrgentVideo
```typescript
type UrgentVideo = {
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
```

### 7.4 LearningModule
```typescript
type LearningModule = {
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
```

### 7.5 VideoAsset
```typescript
type VideoAsset = {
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
```

### 7.6 Assessment
```typescript
type Assessment = {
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
```

### 7.7 XPRule
```typescript
type XPRule = {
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
```

### 7.8 RewardCatalogItem
```typescript
type RewardCatalogItem = {
  id: number;
  name: string;
  description: string;
  pointCost: number;
  stockLimit: number;
  stockRemaining: number;
  category: string;
  active: boolean;
};
```

### 7.9 Product
```typescript
type Product = {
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
  images: string[];  // Array of image URLs or base64 data URLs
};
```

### 7.10 Reel
```typescript
type Reel = {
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
```

### 7.11 UGCSubmission
```typescript
type UGCSubmission = {
  id: number;
  championName: string;
  region: string;
  submissionDate: string;
  status: "Pending" | "Approved" | "Rejected" | "Under Review";
  videoTitle: string;
  avatar: string;       // 2-letter initials
  language: string;      // From ugcLanguages array
  tags: string[];        // From ugcTagOptions or custom
  videoUrl: string;      // Video URL for playback
  reviewParams?: {
    brandCompliance: number;        // 1-10
    productAccuracy: number;        // 1-10
    videoQuality: number;           // 1-10
    languageAppropriateness: number; // 1-10
    competitiveClaims: number;      // 1-10
    legalCompliance: number;        // 1-10
  };
  rejectReason?: string;
};
```

### 7.12 Champion
```typescript
type Champion = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;       // 2-letter initials
  region: string;
  tier: "Gold" | "Silver" | "Bronze";
  level: string;
  xp: number;
  thisMonthXp: number;
  status: "Active" | "Inactive" | "Suspended";
  joinDate: string;
  lastActive: string;
  loginStreak: number;
  modulesCompleted: number;
  modulesInProgress: number;
  assessmentsCompleted: number;
  ugcSubmitted: number;
  ugcApproved: number;
  riskFlag: boolean;
  riskReason?: string;
};
```

### 7.13 NotificationTemplate
```typescript
type NotificationTemplate = {
  id: number;
  name: string;
  triggerEvent: string;
  channel: "Push" | "In-app" | "Both";
  messageTemplate: string;
  active: boolean;
  advanceNoticeDays: number;
  frequencyCap: string;
};
```

### 7.14 BroadcastNotification
```typescript
type BroadcastNotification = {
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
```

### 7.15 NotificationHistoryItem
```typescript
type NotificationHistoryItem = {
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
```

### 7.16 Role
```typescript
type Role = {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
};
```

### 7.17 AuditLogEntry
```typescript
type AuditLogEntry = {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  details: string;
};
```

### 7.18 Reference Arrays

```typescript
// Learning module categories
const moduleCategories = ["All", "Product Knowledge", "Science", "Soft Skills", "Sales", "Compliance"];

// Product categories
const productCategories = ["All", "Orthopedic", "Memory Foam", "Latex", "Spring", "Pocket Spring", "Foam", "Coir"];

// Reel categories
const reelCategories = ["All", "Product Demo", "Product Knowledge", "Testimonial", "Promotion", "Tips & Care", "Education", "Sales Training"];

// UGC languages (10 Indian languages)
const ugcLanguages = ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi"];

// UGC tag options (18 tags)
const ugcTagOptions = [
  "product-demo", "testimonial", "tutorial", "tips", "unboxing", "comparison",
  "sales-pitch", "customer-review", "feature-showcase", "behind-the-scenes",
  "ortho", "memory-foam", "latex", "spring", "foam", "coir", "eco", "premium",
];

// Notification destination options (13 predefined + Custom)
const notificationDestinationOptions = [
  "Home Banner", "App-wide Alert", "Leaderboard Page",
  "Profile - XP Dashboard", "Profile - Level Badge",
  "UGC Gallery - My Submissions", "Urgent Video Section",
  "Learning Module", "Assessment Page", "Product Catalog Page",
  "Reels Feed", "Notification Center", "Custom Deep Link", "Custom",
];

// Notification trigger events (14)
const triggerEvents = [
  'Module published', 'Module scheduled to publish',
  'UGC approved', 'UGC rejected', 'UGC submitted',
  'XP threshold reached', 'Level achieved', 'Urgent video pinned',
  'Quiz deadline approaching', 'Assessment passed', 'Assessment failed',
  'Daily login streak', 'New badge earned', 'Leaderboard update',
];

// Region/Tier/Role/Language/Experience options
const regionOptions = ["North", "South", "East", "West", "All India"];
const tierOptions = ["Gold", "Silver", "Bronze", "All"];
const roleOptions = ["Sales Rep", "Dealer", "Distributor", "Field Manager"];
const languageOptions = ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi"];
const experienceOptions = ["New (0-3 months)", "Mid (3-12 months)", "Veteran (1+ year)"];
```

---

## 8. Mock Data Counts

| Data Array | Count | Key Fields |
|-----------|-------|------------|
| `dashboardMetrics` | 1 object | 6+ KPI values |
| `weeklyModulesCompleted` | 8 entries | Week + completed count |
| `dailyActiveUsers` | 7 entries | Day + user count |
| `contentStatusBreakdown` | 4 entries | Status + count + color |
| `recentActivity` | 8 entries | User + action + target + time |
| `schedulerStatus` | 5 entries | Item + type + scheduledAt + action + status |
| `recommendations` | 6 items | Full Recommendation type with target segments |
| `urgentVideos` | 5 items | Full UrgentVideo type with target segments |
| `learningModules` | 10 items | Full LearningModule type with scheduling |
| `videoAssets` | 15 items | Full VideoAsset type (9 landscape 16:9 + 6 portrait 9:16) |
| `assessments` | 8 items | Full Assessment type with advanced settings |
| `xpRules` | 10 items | Full XPRule type with bonus multiplier |
| `rewardCatalog` | 5 items | Full RewardCatalogItem type |
| `products` | 8 items | Full Product type with images |
| `reels` | 10 items | Full Reel type with video linking |
| `ugcSubmissions` | 8 items | Full UGCSubmission type |
| `champions` | 10 items | Full Champion type |
| `championXPWeekly` | 10 entries | Champion ID + weekly XP data (8 weeks) |
| `championModuleProgress` | 10 entries | Champion ID + module progress |
| `championActivityTimeline` | 10 entries | Champion ID + activity events |
| `notificationTemplates` | 8 items | Full NotificationTemplate type |
| `broadcastNotifications` | 4 items | Full BroadcastNotification type |
| `notificationHistory` | 8 items | Full NotificationHistoryItem type |
| `roles` | 5 items | Full Role type |
| `governanceRules` | 8 items | Rule + category + active |
| `auditLog` | 10 items | Full AuditLogEntry type |
| `moduleCompletionRates` | 6 entries | Module + rate |
| `quizPassRates` | 5 entries | Assessment + pass rate |
| `timeSpentPerModule` | 6 entries | Module + avg minutes |
| `topPerformingReels` | 5 entries | Title + views/likes/shares |
| `productViewCounts` | 6 entries | Product + views |
| `searchTrends` | 6 entries | Term + count |
| `xpDistribution` | 5 entries | Range + champion count |
| `regionalPerformance` | 4 entries | Region + champions + XP + rate |
| `leaderboardSnapshot` | 5 entries | Rank + name + XP + region + badges |

---

## 9. Sidebar Navigation

```typescript
// From sidebar.tsx — 4 sections, 13 nav items
const navSections = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard',  label: 'Dashboard',          icon: LayoutDashboard },
    ],
  },
  {
    label: 'Content',
    items: [
      { id: 'home',       label: 'Home Management',    icon: Home },
      { id: 'learning',   label: 'Learning Modules',   icon: BookOpen },
      { id: 'assessments',label: 'Assessments & Rewards',icon: Award },
      { id: 'videos',     label: 'Video Library',       icon: Video },
      { id: 'products',   label: 'Product Catalog',     icon: Package },
      { id: 'reels',      label: 'Reel Management',     icon: Film },
    ],
  },
  {
    label: 'Community',
    items: [
      { id: 'ugc',        label: 'UGC Moderation',      icon: ShieldCheck },
      { id: 'champions',  label: 'Champions',            icon: Users },
      { id: 'notifications', label: 'Notifications',     icon: Bell },
    ],
  },
  {
    label: 'Insights',
    items: [
      { id: 'analytics',  label: 'Analytics',           icon: BarChart3 },
      { id: 'workflow',   label: 'Workflow',            icon: GitBranch },
      { id: 'settings',   label: 'Settings',            icon: Settings },
    ],
  },
];
```

**Sidebar Styling**:
- Background: `#1A2744` (dark navy)
- Text: `#E8E0D4` (cream)
- Active item: `bg-[#5E9A64] text-white`
- Inactive hover: `bg-[#2D3E5F]`
- Icon color (inactive): `#7A8599`
- Collapsible: 260px ↔ 72px
- Logo: Green rounded square with Moon icon + "Sleepwell / Super Admin Portal" text

---

## 10. Admin ↔ Champion Workflow Summary

This is the core relationship between the two apps:

### 10.1 Admin → Champion Flows
1. **Admin publishes learning module** → Champion sees it in Learn tab
2. **Admin publishes reel** → Champion sees it in Reels Feed
3. **Admin sets home recommendations** → Champion sees on Home Feed
4. **Admin sets urgent videos** → Champion sees pinned alerts
5. **Admin creates assessment** → Champion can take quiz
6. **Admin adds product to catalog** → Champion can browse it
7. **Admin approves UGC** → Champion gets notification + 200 XP
8. **Admin rejects UGC** → Champion gets rejection reason
9. **Admin sends broadcast** → Champion receives notification (In-App or Push)
10. **Admin adjusts champion XP** → Champion sees updated XP total

### 10.2 Champion → Admin Flows
1. **Champion submits UGC reel** → Admin sees in UGC Moderation queue
2. **Champion completes module** → Admin sees in Analytics (completion rates)
3. **Champion takes assessment** → Admin sees quiz pass rates
4. **Champion shares reel** → Admin sees engagement data
5. **Champion earns XP/badges** → Admin sees XP distribution + leaderboard
6. **Champion views product** → Admin sees product view counts

### 10.3 Two-Way Sync
- Leaderboard ↔ Champion Analytics
- Reel engagement ↔ Reels Analytics
- Product views ↔ Catalog Analytics
- Notification delivery ↔ Notification History

---

## 11. Champion App Screens (Reference Only — Not Built)

The Champion App is a **mobile app** with these screens (shown as mockups in the Workflow page):

| Screen | Description |
|--------|-------------|
| Home Feed | Shows recommendations + urgent videos pinned at top |
| Learn | Learning modules list with progress tracking |
| Reels | Short-form video feed (Instagram Reels style) |
| Catalog | Product browser with images, features, benefits |
| Leaderboard | XP rankings with regional filters |
| Badges | Achievement badges collection |
| Create Reel | Video record/upload with language + tag selection |
| Chat Bot | AI-powered assistant for product queries |
| XP & Rewards | Points history, reward redemption |
| Notifications | In-app notification center with destination deep links |

**Bottom Tab Bar**: Home | Learn | Reels | Catalog | Board

---

## 12. Key Implementation Details

### 12.1 Image Handling in Product Catalog
- Images stored as `string[]` in Product type
- Can be URL paths (`/images/products/ortho-pro.png`) or base64 data URLs
- Upload uses `FileReader.readAsDataURL()` for client-side conversion
- Gallery navigation: `activeImageIndex` state object keyed by product ID
- Image navigation arrows appear on hover with `group-hover:opacity-100`

### 12.2 UGC Video Player
- Uses native HTML5 `<video>` element with `controls` attribute
- Video URL comes from `UGCSubmission.videoUrl` field
- Currently uses sample video URL for demo purposes

### 12.3 UGC Tag Editing
- Tags shown as shadcn `Badge` components with X button to remove
- Add tags via: (1) Click from dropdown suggestions, (2) Type + Enter for custom tags
- Autocomplete dropdown filters `ugcTagOptions` by input text
- Custom tags auto-formatted to lowercase-hyphenated

### 12.4 UGC Language Editing
- Uses shadcn `Select` component with `ugcLanguages` options
- Default value from submission, editable in review dialog
- Saved via "Save Changes" button (independent of approve/reject)

### 12.5 Toast Notifications
- All CRUD operations trigger toast via `useToast()` hook
- Example: `toast({ title: 'UGC Approved', description: 'Video title has been approved.' })`

### 12.6 Responsive Design
- Mobile: sidebar becomes overlay with hamburger menu
- Cards/tables adapt with responsive grid (1/2/3 columns)
- `useIsMobile()` hook available (768px breakpoint)

### 12.7 Notification Duplicate Function
- **From Broadcast tab**: `duplicateBroadcast()` takes a `BroadcastNotification`, pre-fills form with "(Copy)" suffix, sets Draft status, clears schedule
- **From History tab**: `duplicateHistory()` takes a `NotificationHistoryItem`, converts channel to deliveryType, pre-fills form similarly
- Both switch to the Broadcast tab and open the dialog with "Duplicate & Edit Broadcast" title
- Blue info banner shown at top of dialog: "This is a copy of an existing notification. Edit as needed, then send or schedule it."
- Smart custom destination detection: if the destination is not in the predefined list, it's treated as a custom deep link
- `isDuplicate` state flag distinguishes between new, edit, and duplicate dialog modes

### 12.8 Notification Destination & Deep Linking
- Each notification has a `destination` field specifying where it navigates in the Champion App
- Predefined destinations cover all major app screens (Home Banner, Leaderboard, etc.)
- Custom deep link option allows admin to enter arbitrary app paths (e.g., `/modules/ortho-pro`)
- Destination preview shown below the dropdown when a selection is made
- Custom destination preview shown in gold-themed box

### 12.9 Notification Delivery Types
- Three toggle buttons in broadcast dialog: In-App, Push, Both
- Each button has distinct color: In-App (green), Push (blue), Both (gold)
- Active state shows solid color; partially active shows translucent background
- Validation ensures at least one delivery type is selected
- Delivery type stored as `('In-App' | 'Push')[]` in BroadcastNotification

### 12.10 Video Library
- All videos (16:9 landscape + 9:16 portrait) are stored in a centralized Video Library
- Videos are differentiated by `aspectRatio` field: "16:9" or "9:16"
- Reel Management only shows 9:16 videos; Learning Modules reference 16:9 videos
- Bulk operations: select multiple videos for archive, tag, or delete
- Upload simulation: 4-phase progress (idle → uploading → processing → ready)
- Delete protection: cannot delete videos with `usageCount > 0`

### 12.11 Champion XP Management
- XP can be adjusted (increased or decreased) via the champion profile
- Adjustment requires a mandatory reason (audit trail)
- Validation: XP cannot go below 0, adjustment amount cannot be 0
- Adjustments are logged in the audit trail
- CSV export available for champion data

---

## 13. API & Backend Notes

- **No real API**: The `src/app/api/route.ts` only returns `{ message: "Hello, world!" }` as a placeholder
- **No database usage**: Prisma is scaffolded with User + Post models but never queried
- **All data is mock**: Stored in `src/components/admin/data.ts` and managed via `useState`
- **No server actions**: Everything is client-side `'use client'` components
- **WebSocket**: A Socket.IO example exists in `examples/websocket/` but is not integrated

### To Make This Production-Ready, You Would Need:
1. Replace mock data with API calls (REST or tRPC)
2. Implement database schema for all entities
3. Add authentication middleware (NextAuth is installed)
4. Add server actions for mutations
5. Implement file upload endpoints for images and videos
6. Add real-time notifications (WebSocket)
7. Add form validation with Zod + react-hook-form (both installed)

---

## 14. Configuration Files

### 14.1 next.config.ts
```typescript
const nextConfig = {
  output: "standalone",
  ignoreBuildErrors: true,
  reactStrictMode: false,
};
```

### 14.2 tsconfig.json
- Target: ES2017, Module: ESNext, Bundler resolution
- Strict mode (but `noImplicitAny: false`)
- Path alias: `@/* → ./src/*`

### 14.3 components.json (shadcn/ui)
```json
{
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": { "config": "tailwind.config.ts" },
  "aliases": { "components": "@/components", "utils": "@/lib/utils" }
}
```

### 14.4 Caddyfile
- Reverse proxy: port 81 → localhost:3000
- Supports `XTransformPort` query parameter for WebSocket

---

## 15. Product Images

8 AI-generated product images exist at `/public/images/products/`:

| File | Product | Category |
|------|---------|----------|
| `ortho-pro.png` | Sleepwell Ortho Pro | Orthopedic |
| `dreamlite.png` | DreamLite Supreme | Memory Foam |
| `spine-guard.png` | Sleepwell Spine Guard | Orthopedic |
| `latex-plus.png` | Latex Plus Natural | Latex |
| `spring-comfort.png` | Spring Comfort Plus | Spring |
| `dignity.png` | Sleepwell Dignity | Foam |
| `regal.png` | Sleepwell Regal | Pocket Spring |
| `navbharat.png` | Sleepwell Navbharat | Coir |

---

## 16. Reference Files

| File | Purpose |
|------|---------|
| `/upload/lms_v2.0.html` | Original Sleepwell LMS portal HTML — used as design reference for colors, layout, components |
| `/upload/Sleepwell Champion LMS Documentation.pdf` | Product requirements document — CMS module specifications |

---

## 17. Current Limitations

1. **No backend**: All data is mock/hardcoded, no persistence
2. **No auth**: Hardcoded "Super Admin" user in header
3. **No real-time**: No WebSocket integration for live updates
4. **No file storage**: Images/videos use URLs or base64, no cloud storage
5. **No validation**: Form inputs have no Zod validation
6. **No i18n**: English only (though UGC supports 10 Indian languages)
7. **No pagination**: All tables show all records at once
8. **No search debouncing**: Search inputs filter immediately on keystroke
9. **No optimistic updates**: State updates are synchronous and local only
10. **Champion App not built**: Only mockups exist in the Workflow page

---

*This document provides a complete reference of the Sleepwell Champion LMS Admin Dashboard for AI-assisted development.*
