# Design Guidelines: Banking Website

## Design Approach
**System Selected:** Hybrid approach drawing from established fintech leaders (Stripe, Wise, Revolut) combined with Material Design principles for data-heavy interfaces.

**Key Design Principles:**
- Trust through clarity and consistency
- Security-focused visual language
- Information hierarchy for quick scanning
- Professional yet approachable aesthetic

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 221 83% 53% (Professional blue - trust and stability)
- Background: 0 0% 100% (Pure white)
- Surface: 220 13% 97% (Light gray for cards)
- Text Primary: 222 47% 11% (Near black)
- Text Secondary: 215 16% 47% (Muted blue-gray)
- Success: 142 71% 45% (Transaction success)
- Danger: 0 72% 51% (Alerts, negative balances)
- Border: 220 13% 91%

**Dark Mode:**
- Primary: 221 83% 53% (Same blue for consistency)
- Background: 222 47% 11% (Deep navy-black)
- Surface: 217 33% 17% (Elevated dark cards)
- Text Primary: 0 0% 98% (Near white)
- Text Secondary: 215 20% 65% (Muted light blue-gray)
- Success/Danger: Same as light mode
- Border: 217 33% 24%

### B. Typography
- **Primary Font:** Inter (Google Fonts) - clean, readable, modern
- **Monospace Font:** JetBrains Mono - for account numbers, amounts, transaction IDs
- **Hierarchy:**
  - H1: text-4xl font-bold (Dashboard titles)
  - H2: text-2xl font-semibold (Section headers)
  - H3: text-xl font-semibold (Card titles)
  - Body: text-base (General content)
  - Small: text-sm (Secondary info, timestamps)
  - Financial Data: text-lg font-mono font-semibold

### C. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Card gaps: gap-4 to gap-6
- Container max-width: max-w-7xl

### D. Component Library

**Navigation:**
- Persistent sidebar (desktop) with account overview
- Collapsible hamburger menu (mobile)
- Quick actions toolbar with icons (Transfer, Pay, Deposit)

**Dashboard Cards:**
- Account balance cards with large monospace numbers
- Transaction list with alternating subtle backgrounds
- Quick stats grid (2x2 on desktop, stacked on mobile)
- Recent activity feed with timestamps

**Forms:**
- Single-column layouts for clarity
- Clear labels above inputs
- Input fields with border-2 and focus states
- Two-factor authentication components
- Amount inputs with currency symbols

**Data Display:**
- Transaction tables with sortable columns
- Account statement exports
- Balance graphs with clean line charts
- Status badges (pending, completed, failed)

**Security Elements:**
- Session timeout indicators
- Security verification badges
- Encrypted connection indicators
- Two-step verification prompts

**Overlays:**
- Transaction confirmation modals
- Transfer money slide-over panels
- Account settings drawers

### E. Visual Treatments

**Cards & Containers:**
- Rounded corners: rounded-lg to rounded-xl
- Subtle shadows: shadow-sm on cards, shadow-md on elevated elements
- Borders: border border-gray-200 dark:border-gray-700

**Interactive States:**
- Buttons: Primary filled blue, secondary outline, hover with subtle scale
- Links: Underline on hover, blue color
- Focus states: ring-2 ring-blue-500

**Iconography:**
- Use Heroicons (outline style)
- Icons at 20px/24px sizes
- Consistent icon placement (left of labels)

### Images
No large hero images required. Banking sites prioritize functionality over visual storytelling. Use:
- Small illustrative graphics for empty states (no transactions yet)
- Icon-based feature representations
- Security badge/certification logos in footer

## Layout Specifications

**Dashboard Layout:**
- Sidebar navigation (256px width on desktop)
- Main content area with max-w-7xl container
- Top bar with user profile and notifications
- Grid-based account overview (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

**Transaction Pages:**
- Filterable list with search
- Date range selectors
- Category filters
- Export options

**Forms (Transfers/Payments):**
- Progressive disclosure (show fields as needed)
- Real-time validation feedback
- Clear error messages
- Confirmation summaries before submission

## Accessibility & Security Visual Cues
- High contrast for all text (WCAG AAA where possible)
- Clear focus indicators
- Loading states for all async operations
- Success/error notifications with icons and color
- Secure padlock icons for encrypted sections