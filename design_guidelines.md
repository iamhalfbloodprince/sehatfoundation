# Design Guidelines: Online Exam Management System

## Design Approach
**Utility-Focused Design System Approach** - Given the educational/productivity nature and need for efficiency across multiple user roles, we'll follow **Material Design 3** principles with customizations for the exam environment.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Primary: 214 88% 27% (Deep blue - trustworthy, professional)
- Primary Light: 214 100% 97% (Very light blue backgrounds)
- Surface: 0 0% 98% (Light mode backgrounds)
- Surface Dark: 220 13% 9% (Dark mode backgrounds)

**Semantic Colors:**
- Success: 142 71% 45% (Correct answers, completed exams)
- Warning: 38 92% 50% (Time warnings, flagged activities)
- Error: 0 84% 60% (Incorrect answers, system errors)
- Info: 217 91% 60% (Neutral information, instructions)

### B. Typography
**Font Family:** Inter (Google Fonts)
- Headers: Inter 600 (Semi-bold)
- Body: Inter 400 (Regular)
- UI Elements: Inter 500 (Medium)
- Code/IDs: JetBrains Mono 400

**Scale:**
- Display: 2.5rem (40px) - Page titles
- Heading 1: 2rem (32px) - Section headers
- Heading 2: 1.5rem (24px) - Card titles
- Body Large: 1.125rem (18px) - Important content
- Body: 1rem (16px) - Standard text
- Caption: 0.875rem (14px) - Secondary info

### C. Layout System
**Spacing Units:** Tailwind units 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2 (8px)
- Standard spacing: p-4, m-4 (16px)
- Section spacing: p-6, m-6 (24px)
- Large spacing: p-8, m-8 (32px)
- Page spacing: p-12, m-12 (48px)
- Container spacing: p-16, m-16 (64px)

### D. Component Library

**Navigation:**
- Top navigation bar with role-based menu items
- Sidebar navigation for admin/teacher dashboards
- Breadcrumb navigation for deep pages
- Tab navigation for exam sections

**Data Display:**
- Clean tables with zebra striping for user/result lists
- Status badges with semantic colors
- Progress indicators for exam completion
- Real-time monitoring cards with activity indicators

**Forms:**
- Consistent form layouts with clear validation states
- Upload areas for CSV imports with drag-drop styling
- Question creation forms with type-specific inputs
- Bulk action controls for user management

**Exam Interface:**
- Prominent timer display with color-coded urgency
- Question cards with clear option selection
- Navigation sidebar showing progress
- Auto-save indicators and status messages

**Overlays:**
- Confirmation modals for critical actions
- Exam instruction overlays before starting
- Results modals with score breakdown
- Alert banners for system notifications

### E. Role-Specific Design Considerations

**Student Interface:**
- Minimal distractions during exams
- Large, touch-friendly answer options
- Clear progress indicators
- Calming color scheme to reduce anxiety

**Admin/Teacher Interface:**
- Information-dense layouts for efficiency
- Quick action buttons for bulk operations
- Clear visual hierarchy for complex data
- Export/import visual feedback

**Proctor Interface:**
- Dashboard-style layout for monitoring
- Alert-focused design with clear status indicators
- Real-time updates with subtle animations
- Flag/action controls prominently placed

### F. Accessibility & Performance
- High contrast ratios (4.5:1 minimum)
- Consistent dark mode across all components
- Focus indicators for keyboard navigation
- Screen reader optimized labels
- Minimal animations to avoid distraction during exams

### G. Key Design Principles
1. **Trust & Security:** Professional appearance with clear security indicators
2. **Clarity:** Unambiguous UI elements, especially for exam-taking
3. **Efficiency:** Quick access to frequently used functions
4. **Consistency:** Unified experience across all user roles
5. **Stress Reduction:** Calming design for high-pressure exam situations

This design system prioritizes functionality and user confidence while maintaining a modern, professional appearance suitable for educational institutions.