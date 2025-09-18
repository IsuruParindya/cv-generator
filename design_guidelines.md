# CV Generator Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** - This is a productivity tool where efficiency and usability are paramount. Using **Material Design 3** principles with Tailwind CSS implementation for clean, professional interface patterns.

## Core Design Elements

### Color Palette
**Dark Mode Primary:**
- Background: `220 13% 9%` (slate-900)  
- Surface: `220 13% 18%` (slate-800)
- Primary: `217 91% 60%` (blue-500)
- Text: `220 9% 95%` (slate-50)

**Light Mode Primary:**
- Background: `0 0% 100%` (white)
- Surface: `220 14% 96%` (slate-50)  
- Primary: `217 91% 60%` (blue-500)
- Text: `220 9% 15%` (slate-900)

**Accent Colors:**
- Success: `142 76% 36%` (emerald-600)
- Warning: `25 95% 53%` (orange-500)
- Border: `220 13% 91%` / `220 13% 28%` (light/dark)

### Typography
- **Primary Font:** Inter (Google Fonts)
- **Headings:** font-semibold to font-bold (600-700 weight)
- **Body:** font-normal (400 weight)
- **Scale:** text-sm, text-base, text-lg, text-xl, text-2xl

### Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, and 12
- Micro spacing: p-2, m-2
- Standard spacing: p-4, gap-4, space-y-6  
- Section spacing: py-8, my-12
- Container max-width: max-w-7xl with mx-auto

### Component Library

**Navigation:**
- Clean horizontal navbar with dark mode toggle
- Brand/logo on left, navigation items center, toggle on right
- Mobile hamburger menu with slide-out drawer

**Input Forms:**
- Grouped form sections with clear labels
- Material-style input fields with focus states
- Add/remove buttons for dynamic entries
- Drag handles for reordering (subtle grip icon)

**CV Preview:**
- Professional single-column layout
- Clear section headers with consistent hierarchy
- Proper spacing between sections (space-y-6)
- Print-friendly styling considerations

**Buttons & Actions:**
- Primary: Solid blue buttons for main actions (Download PDF)
- Secondary: Outline buttons for add/remove actions
- Destructive: Red outline for remove/delete actions
- Icon buttons: Subtle background for reorder handles

**Data Display:**
- Card-based sections for form inputs
- Clean list layouts for experience/education entries
- Subtle dividers between sections
- Status indicators for form completion

**Overlays:**
- Modal dialogs for confirmations
- Toast notifications for actions (PDF generated, etc.)
- Loading states during PDF generation

### Responsive Design
- **Mobile-first approach**
- **Breakpoints:** sm (640px), md (768px), lg (1024px)
- **Layout shifts:** 
  - Mobile: Stacked single column
  - Tablet: Side-by-side input/preview
  - Desktop: Optimized two-column layout (40/60 split)

### Key UX Patterns
- **Live Preview:** Real-time updates as user types
- **Progressive Disclosure:** Collapsible form sections
- **Visual Feedback:** Loading states, success indicators
- **Error Prevention:** Form validation with clear messaging
- **Keyboard Navigation:** Tab order and shortcuts for power users

### Professional CV Styling
- **Clean Typography Hierarchy:** Consistent heading sizes
- **Proper Spacing:** Generous whitespace for readability
- **Section Organization:** Logical flow (Personal → Experience → Education → Skills → Projects)
- **Print Optimization:** Appropriate margins and page breaks for PDF export

No hero images or marketing visuals needed - this is a utility application focused on clean, efficient form interfaces and professional document output.