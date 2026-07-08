---
Task ID: 1
Agent: Main Agent
Task: Fix UGC/notification badge CSS classes and enhance UGC section with separate status tabs

Work Log:
- Identified that `badge-pending`, `badge-approved`, `badge-rejected`, `badge-review` CSS classes were used in UGC component but never defined anywhere - causing status badges to appear unstyled
- Replaced undefined CSS classes with proper Tailwind inline classes (e.g., `bg-[#FFF6DC] text-[#C49A2A]` for Pending)
- Added `StatusBadge` component with proper icon + styling for each status
- Added `formatTimeAgo` helper function for relative timestamps
- Completely redesigned UGC section from 2-tab layout (Pending/History) to 5-tab layout:
  - **All**: Shows complete history of ALL submissions with table view including timestamps
  - **Pending**: Card view for pending items requiring review
  - **Under Review**: Card view for items currently being reviewed
  - **Approved**: Table view with review scores, featured status, and reviewed-at timestamps
  - **Rejected**: Table view with rejection reasons and reviewed-at timestamps
- Added `reviewedAt` field to UGCSubmission type in data.ts
- Added `reviewedAt` timestamps to approved/rejected mock data entries
- Updated handleApprove/handleReject to auto-set reviewedAt timestamp on new reviews
- Updated stats row to show 5 status counts (All/Pending/Under Review/Approved/Rejected)
- Each tab shows count badges and time information
- Build verified successfully with `npx next build`

Stage Summary:
- Fixed the broken status badge CSS classes in UGC section (the "error" user reported)
- Enhanced UGC section with separate tabs for each status with timestamps
- Added reviewedAt timestamps for approved/rejected items
- Build passes successfully
