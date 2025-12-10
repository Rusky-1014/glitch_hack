# Cyclone Sentinel - Complete UI/UX Implementation Guide

This document provides detailed implementation notes, component hierarchies, and design rationale for all screens in the Cyclone Sentinel platform.

---

## 1. Global Design System

### Color Palette

**Philosophy**: Colors chosen for calm, clarity, and emergency readiness.

```css
/* Background - Soft, neutral, easy on eyes during stress */
--bg-primary: #F8FAFB;
--bg-card: #FFFFFF;
--bg-dark: #E8ECEF;

/* Primary Brand - Calm teal/blue (trust, safety, water) */
--primary-500: #00AFAF;
--primary-600: #008C8C;
--primary-50: #E6F7F7;

/* Risk Colors - Universal traffic light system */
--risk-safe: #10B981;    /* Green */
--risk-caution: #F59E0B; /* Orange/Yellow */
--risk-danger: #EF4444;  /* Red */

/* Text - High contrast for readability */
--text-primary: #1F2937;
--text-secondary: #6B7280;
--text-muted: #9CA3AF;
```

### Typography Hierarchy

```css
/* Headings */
h1: 3xl (1.875rem/30px), bold, text-primary
h2: 2xl (1.5rem/24px), bold, text-primary
h3: xl (1.25rem/20px), bold, text-primary

/* Body */
p: base (1rem/16px), regular, text-secondary
small: sm (0.875rem/14px), regular, text-muted

/* Font Family */
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Component Library

#### Button Component

```jsx
// src/components/ui/Button.jsx

<Button variant="primary" size="md" fullWidth={false}>
  Click Me
</Button>

// Variants:
// - primary: Main CTA (teal bg, white text)
// - secondary: Alternative action (gray bg)
// - danger: Destructive action (red bg)
// - outline: Secondary emphasis (border only)
// - ghost: Minimal style (text only)

// Sizes: sm, md, lg
```

**Usage Examples**:
- Primary: "Send Alert", "Save Changes", "Create Account"
- Secondary: "Cancel", "Skip", "Back"
- Danger: "Delete Account", "Emergency Alert"
- Outline: "Learn More", "View Details"
- Ghost: "Back", navigation links

#### Card Component

```jsx
// src/components/ui/Card.jsx

<Card variant="default" hover={true} padding="default">
  {children}
</Card>

// Variants:
// - default: Standard shadow
// - elevated: Prominent shadow
// - bordered: Border instead of shadow

// Padding: none, sm, default, lg
```

**Usage Examples**:
- Dashboard risk cards
- Member profile cards
- Alert history items
- Settings sections

#### Input Component

```jsx
// src/components/ui/Input.jsx

<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  value={value}
  onChange={handleChange}
  error="Invalid email format"
  required
/>
```

**Features**:
- Floating/fixed labels
- Error state styling
- Required field indicator
- Auto-focus support

#### Badge Component

```jsx
// src/components/ui/Badge.jsx

<Badge variant="danger" size="md">
  HIGH RISK
</Badge>

// Variants: safe, caution, danger, info, neutral
// Sizes: sm, md, lg
```

**Usage**:
- Risk level indicators
- Status pills (Received, Pending)
- Notification counts

---

## 2. Landing Page Implementation

### Component Hierarchy

```
LandingPage
├── Navigation Bar
│   ├── Logo + Title
│   └── Auth Buttons (Login, Get Started)
├── Hero Section
│   ├── Left: Content
│   │   ├── Title
│   │   ├── Subheading
│   │   ├── Description
│   │   ├── CTA Buttons
│   │   └── Social Proof Text
│   └── Right: Illustration/Demo Card
├── Features Section
│   ├── Section Header
│   └── 4-Column Grid
│       └── Feature Cards (Icon, Title, Description)
├── How It Works Section
│   ├── Section Header
│   └── 3-Step Flow
│       └── Numbered Cards
├── Screenshots Preview
│   └── 3-Column Grid
│       └── Screenshot Cards
├── Call to Action Section
│   ├── Headline
│   ├── Description
│   └── CTA Button
└── Footer
    ├── 4-Column Links Grid
    └── Copyright
```

### Key Design Decisions

**Hero Section**:
- **Large, bold headline**: Immediately communicates value
- **Gradient background** (primary-50 to blue-50): Soft, approachable
- **Two CTA buttons**: Primary for signup, secondary for login
- **Visual preview**: Shows actual dashboard UI to build trust

**Features Grid**:
- **Icon-first design**: Visual recognition before reading
- **Hover effect on cards**: Interactive feedback
- **Concise descriptions**: One-line value props

**Code Snippet - Hero Section**:

```jsx
<section className="relative bg-gradient-to-br from-primary-50 via-blue-50 to-teal-50 py-20 md:py-32">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-5xl md:text-6xl font-bold text-text-primary leading-tight mb-6">
          Stay One Step Ahead of the Storm
        </h1>
        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
          AI-powered early warning and family safety for cyclones, floods, and heatwaves.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="primary" size="lg">
            <Shield className="w-5 h-5" />
            Protect My Family
          </Button>
          <Button variant="outline" size="lg">
            Login
          </Button>
        </div>
      </div>
      {/* Right side illustration */}
    </div>
  </div>
</section>
```

---

## 3. Authentication Pages

### Layout Pattern

All auth pages follow this structure:
- **Two-column layout** (desktop): Left = branding, Right = form
- **Single column** (mobile): Stacked vertically
- **Consistent visual treatment**: Same gradient background

### Login Page

**Component Hierarchy**:
```
LoginPage
├── Container (centered, gradient background)
└── Two-Column Grid
    ├── Left Panel (hidden on mobile)
    │   ├── Logo
    │   ├── Welcome Message
    │   └── Feature Highlights (3 items)
    └── Right Panel (Card)
        ├── Page Title
        ├── Login Form
        │   ├── Email Input
        │   ├── Password Input
        │   ├── Remember Me Checkbox
        │   ├── Forgot Password Link
        │   └── Submit Button
        └── Signup Link
```

**Code Snippet - Login Form**:

```jsx
<Card className="w-full">
  <h2 className="text-3xl font-bold text-text-primary mb-2">
    Login to your account
  </h2>
  <p className="text-text-secondary mb-8">
    Enter your credentials to access your dashboard
  </p>

  <form onSubmit={handleSubmit} className="space-y-6">
    <Input
      label="Email Address"
      type="email"
      name="email"
      placeholder="you@example.com"
      value={formData.email}
      onChange={handleChange}
      required
    />

    <Input
      label="Password"
      type="password"
      name="password"
      placeholder="Enter your password"
      value={formData.password}
      onChange={handleChange}
      required
    />

    <Button type="submit" variant="primary" size="lg" fullWidth>
      Login
      <ArrowRight className="w-5 h-5" />
    </Button>
  </form>
</Card>
```

### Signup Page

**Additional Elements**:
- Confirm password field
- Terms & Privacy checkbox
- Password strength indicator (future)

### Forgot Password Page

**Flow**:
1. User enters email
2. Submit → Success message shown
3. Option to return to login or retry

---

## 4. Onboarding Flow

### Design Philosophy
- **Progressive disclosure**: One question at a time
- **Clear progress indicator**: Visual feedback on completion
- **Optional skip**: Don't force everything upfront
- **Contextual help**: Explain why each field matters

### Step Structure

**Progress Bar**:
```jsx
<div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
  <div
    className="h-full bg-primary-500 transition-all duration-300"
    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
  />
</div>
```

**Step 1 - Location Setup**:
```jsx
<div className="space-y-6">
  <div className="grid md:grid-cols-2 gap-6">
    <Input label="Pincode" type="text" placeholder="110001" />
    <Input label="City" type="text" placeholder="New Delhi" />
  </div>

  <Button variant="outline" fullWidth>
    <Locate className="w-5 h-5" />
    Use my current location
  </Button>

  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
    <p className="text-sm text-blue-800">
      <strong>Why we need this:</strong> Accurate location helps us provide
      precise weather forecasts and risk predictions.
    </p>
  </div>
</div>
```

**Step 2 - Risk Profile**:
- Checkbox list with descriptions
- Each option explained with helper text
- Visual hierarchy: Icon → Bold text → Description

**Step 3 - Family Members**:
- Add member form (collapsible card)
- List of added members
- Remove functionality
- Skip option for later

**Navigation**:
```jsx
<div className="flex items-center justify-between mt-12 pt-6 border-t">
  <Button variant="ghost" onClick={handleBack}>
    <ArrowLeft /> Back
  </Button>
  <div className="flex items-center gap-3">
    {isLastStep && <Button variant="ghost">Skip for now</Button>}
    <Button variant="primary" onClick={handleNext}>
      {isLastStep ? 'Finish & Go to Dashboard' : 'Continue'}
      <ArrowRight />
    </Button>
  </div>
</div>
```

---

## 5. Main App Layout

### Architecture

```
MainLayout
├── Sidebar (Desktop only)
│   ├── Logo Section
│   ├── Navigation Menu
│   │   └── NavLink Items (5)
│   └── User Profile Section
│       └── Profile Dropdown
├── Top Navigation Bar
│   ├── Mobile Menu Toggle
│   ├── Logo (Mobile)
│   ├── Location & Date/Time
│   ├── Notifications Icon
│   └── Profile Icon (Mobile)
├── Mobile Navigation (Conditional)
└── Main Content Area (Outlet)
```

### Sidebar Navigation

**Active State**:
```jsx
<NavLink
  to="/app/dashboard"
  className={({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive
        ? 'bg-primary-50 text-primary-600 font-semibold'
        : 'text-text-secondary hover:bg-gray-100'
    }`
  }
>
  <LayoutDashboard className="w-5 h-5" />
  <span>Dashboard</span>
</NavLink>
```

**Badge for Notifications**:
```jsx
{item.badge > 0 && (
  <Badge variant="danger" size="sm">
    {item.badge}
  </Badge>
)}
```

### Responsive Behavior

**Desktop (lg+)**:
- Sidebar visible, fixed width (288px / 18rem)
- Top bar shows location and time
- Main content area fills remaining space

**Mobile (< lg)**:
- Sidebar hidden
- Hamburger menu toggles mobile navigation
- Top bar shows logo and profile
- Full-width content area

---

## 6. Dashboard

### Layout Strategy

**Three-Zone Layout**:
1. **Top**: Hero risk card (full width)
2. **Middle**: Two-column grid (2/3 left, 1/3 right)
3. **Bottom**: Full-width cards

### Current Risk Card (Hero)

**Design**:
- **Large size**: Commands attention immediately
- **Color-coded background**: Visual risk indication
  - Low: Green gradient
  - Medium: Yellow/Orange gradient
  - High: Red gradient
- **Large text**: "HIGH RISK" in 4xl font
- **Icon**: Alert triangle (size matches urgency)
- **Weather stats**: Wind, rainfall, temperature

**Code Snippet**:

```jsx
<Card className={`${getRiskBgClass(currentRisk)} border-2`} padding="lg">
  <div className="flex items-center gap-6">
    <div className="w-20 h-20 bg-white/80 rounded-xl flex items-center justify-center">
      <AlertTriangle className="w-12 h-12 text-risk-danger" />
    </div>
    <div>
      <h1 className="text-4xl font-bold uppercase">HIGH RISK</h1>
      <p className="text-lg">For Mumbai in the next 6-12 hours</p>
      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5" />
          <span className="text-sm font-semibold">Wind: 65 km/h</span>
        </div>
        {/* More stats */}
      </div>
    </div>
    <Button variant="danger">Alert Family Now</Button>
  </div>
</Card>
```

### Explainability Card

**Purpose**: Build trust through transparency

**Structure**:
- AI icon + heading
- 4-5 bullet points with icon indicators
- Color-coded severity (red = critical, yellow = warning, blue = info)

```jsx
<div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
  <div className="w-6 h-6 bg-risk-danger rounded-full flex items-center justify-center">
    <span className="text-white text-xs font-bold">!</span>
  </div>
  <p>
    <strong>Wind speed has increased by 60%</strong> in the last 3 hours
  </p>
</div>
```

### Risk Timeline

**Visual Design**:
- Horizontal bar chart
- Time blocks: Now, +3h, +6h, +12h, +24h
- Color-coded by risk level
- Badge showing risk level per block

**Interaction**:
- Hover shows tooltip with details
- Click to view specific time period (future enhancement)

### Actionable Checklist (Sidebar)

**Features**:
- Checkbox list
- Completed items struck through
- Progress indicator (X of Y completed)
- Sticky positioning (stays visible on scroll)

```jsx
<label className="flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50">
  <input
    type="checkbox"
    checked={item.completed}
    onChange={() => toggleItem(item.id)}
    className="w-5 h-5 text-primary-500 mt-0.5"
  />
  <span className={item.completed ? 'line-through text-muted' : 'font-medium'}>
    {item.text}
  </span>
</label>
```

---

## 7. Map & Visual Intelligence

### Core Concept

**Time-Travel Map**: Netflix-style scrubbing through disaster timeline

### Component Structure

```
MapIntelligence
├── Header
│   ├── Page Title
│   └── Disaster Type Selector (Pills)
├── Main Grid (4 columns)
│   ├── Map Area (3 columns)
│   │   ├── Map Canvas
│   │   │   ├── Color Overlay (risk zones)
│   │   │   ├── Cyclone Path (SVG)
│   │   │   ├── User Location Pin
│   │   │   └── Legend
│   │   └── Timeline Slider
│   │       ├── Range Input
│   │       └── Time Markers
│   └── Side Panel (1 column)
│       ├── Current View Info Card
│       │   ├── Time
│       │   ├── Risk Badge
│       │   ├── Threat Description
│       │   ├── Wind & Rain Stats
│       │   └── Recommended Action
│       └── Help Card
└── Custom Slider Styles
```

### Timeline Slider Implementation

**HTML Structure**:
```jsx
<div className="flex-1 relative">
  <input
    type="range"
    min="0"
    max="5"
    value={timelineValue}
    onChange={(e) => setTimelineValue(parseInt(e.target.value))}
    className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
    style={{
      background: `linear-gradient(to right,
        #00AFAF 0%,
        #00AFAF ${(timelineValue / 5) * 100}%,
        #E5E7EB ${(timelineValue / 5) * 100}%,
        #E5E7EB 100%)`
    }}
  />

  {/* Time Markers */}
  <div className="flex justify-between mt-2">
    {timelineMarks.map((mark) => (
      <button
        onClick={() => setTimelineValue(mark.value)}
        className={timelineValue === mark.value ? 'text-primary-500' : 'text-muted'}
      >
        {mark.label}
      </button>
    ))}
  </div>
</div>
```

**Custom Styles**:
```css
input[type='range'].slider::-webkit-slider-thumb {
  appearance: none;
  width: 24px;
  height: 24px;
  background: #00AFAF;
  border: 3px solid white;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
```

### Map Visualization

**Background Gradient** (changes with risk):
```jsx
const getMapGradient = () => {
  switch (currentData.risk) {
    case 'low':
      return 'from-green-200 via-green-300 to-green-400'
    case 'medium':
      return 'from-yellow-200 via-orange-300 to-orange-400'
    case 'high':
      return 'from-red-300 via-red-400 to-red-500'
  }
}

<div className={`bg-gradient-to-br ${getMapGradient()} transition-all duration-500`}
     style={{ opacity: currentData.mapOpacity }}>
  {/* Map content */}
</div>
```

**Cyclone Path (SVG)**:
```jsx
<svg className="absolute inset-0 w-full h-full">
  {/* Past path - solid line */}
  <path
    d="M 100 400 Q 200 350, 300 320"
    stroke="rgba(255, 255, 255, 0.6)"
    strokeWidth="4"
    fill="none"
  />

  {/* Current position - pulsing circle */}
  <circle cx="500" cy="260" r="30" fill="rgba(239, 68, 68, 0.3)" />
  <circle cx="500" cy="260" r="15" fill="rgba(239, 68, 68, 0.6)" />
  <circle cx="500" cy="260" r="8" fill="rgba(239, 68, 68, 1)" />

  {/* Future path - dashed line */}
  <path
    d="M 500 260 Q 600 220, 700 200"
    stroke="rgba(255, 255, 255, 0.4)"
    strokeWidth="4"
    strokeDasharray="15,10"
    fill="none"
  />
</svg>
```

---

## 8. Family & Group Safety

### Summary Cards

**4-Card Grid**:
1. Total Members (primary icon)
2. Safe/Received (green icon)
3. Pending (yellow icon)
4. No Response (red icon)

**Structure**:
```jsx
<Card hover>
  <div className="flex items-center justify-between">
    <div>
      <p className="text-muted text-sm font-semibold">Total Members</p>
      <p className="text-3xl font-bold">{count}</p>
    </div>
    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
      <Users className="w-6 h-6 text-primary-500" />
    </div>
  </div>
</Card>
```

### Member Cards

**Design Pattern**:
- Avatar (gradient circle with initial)
- Name + Relation
- Status badge (top-right)
- 3-column info grid (contact, location, last alert)
- Action buttons

```jsx
<Card variant="bordered" hover>
  <div className="flex items-center gap-4">
    {/* Avatar */}
    <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full">
      <span className="text-white text-xl font-bold">
        {member.name.charAt(0)}
      </span>
    </div>

    {/* Info */}
    <div className="flex-1">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-bold">{member.name}</h3>
          <p className="text-sm text-secondary">{member.relation}</p>
        </div>
        <Badge variant={statusInfo.variant}>
          <StatusIcon className="w-4 h-4" />
          {statusInfo.text}
        </Badge>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-3">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <span className="text-sm">{member.contact}</span>
        </div>
        {/* More info */}
      </div>
    </div>

    {/* Actions */}
    <Button variant="outline" size="sm">
      <Send className="w-4 h-4" />
      Send Alert
    </Button>
  </div>
</Card>
```

### Add Member Modal

**Form Fields**:
1. Name (text input)
2. Relation (dropdown select)
3. Contact Type (radio: phone/email)
4. Contact (input - type changes based on radio)

**Validation**:
- All fields required
- Email/phone format validation
- Duplicate contact check (future)

---

## 9. Alerts Center

### Filter System

**Chip-based filters**:
```jsx
<button
  onClick={() => setSelectedFilter(filter.id)}
  className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
    selectedFilter === filter.id
      ? 'bg-primary-500 text-white shadow-soft'
      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
  }`}
>
  <span>{filter.label}</span>
  <span className="px-2 py-0.5 rounded-full text-xs bg-white/20">
    {filter.count}
  </span>
</button>
```

### Alert List Items

**Card Layout**:
- Icon (left, color-coded)
- Title + Badge
- Description (line-clamped to 2 lines)
- Metadata row (timestamp, recipients)
- Chevron (right, indicates clickable)

**Hover Effect**:
- Card elevation increases
- Background subtly changes
- Cursor becomes pointer

### Alert Detail Modal

**Sections**:
1. Header (icon + title + badge)
2. Why this alert? (reason text)
3. Recommended Actions (numbered list)
4. Recipients (stats + status)
5. Action buttons (Close, Resend)

```jsx
<Modal isOpen={showModal} onClose={closeModal} title="Alert Details" size="lg">
  {/* Header with icon and badge */}
  <div className="flex items-start gap-4">
    <div className="w-16 h-16 bg-red-100 rounded-xl">
      <AlertTriangle className="w-8 h-8 text-red-600" />
    </div>
    <div>
      <Badge variant="danger">HIGH RISK</Badge>
      <h2 className="text-2xl font-bold mt-2">{alert.title}</h2>
    </div>
  </div>

  {/* Reason */}
  <div>
    <h3 className="text-lg font-bold mb-2">Why this alert?</h3>
    <p className="text-secondary">{alert.reason}</p>
  </div>

  {/* Actions */}
  <div>
    <h3 className="text-lg font-bold mb-3">Recommended Actions</h3>
    {alert.actions.map((action, i) => (
      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
        <div className="w-6 h-6 bg-primary-500 text-white rounded-full">
          {i + 1}
        </div>
        <p>{action}</p>
      </div>
    ))}
  </div>
</Modal>
```

---

## 10. Settings Page

### Tab Navigation

**Horizontal tabs** (desktop) / **Dropdown** (mobile - future):
```jsx
const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'location', label: 'Location & Risk', icon: MapPin },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
]

<div className="flex gap-2">
  {tabs.map((tab) => (
    <button
      onClick={() => setActiveTab(tab.id)}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg ${
        activeTab === tab.id
          ? 'bg-primary-500 text-white'
          : 'text-secondary hover:bg-gray-100'
      }`}
    >
      <Icon />
      <span>{tab.label}</span>
    </button>
  ))}
</div>
```

### Notification Toggles

**Custom Toggle Switch**:
```jsx
<div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
  <div className="flex items-center gap-3">
    <Mail className="w-5 h-5" />
    <div>
      <p className="font-semibold">Email Alerts</p>
      <p className="text-sm text-secondary">Receive alerts via email</p>
    </div>
  </div>

  {/* Toggle Switch */}
  <label className="relative inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      checked={emailAlerts}
      onChange={(e) => setEmailAlerts(e.target.checked)}
      className="sr-only peer"
    />
    <div className="w-14 h-8 bg-gray-200 rounded-full peer
                    peer-checked:after:translate-x-6
                    peer-checked:bg-primary-500
                    after:absolute after:top-1 after:left-1
                    after:bg-white after:rounded-full
                    after:h-6 after:w-6 after:transition-all">
    </div>
  </label>
</div>
```

### Danger Zone

**Visual Treatment**:
- Red background (`bg-red-50`)
- Red border (`border-red-200`)
- Shield/warning icon
- Clear warning text
- Separate "Delete Account" button

```jsx
<Card className="bg-red-50 border-2 border-red-200">
  <div className="flex items-start gap-3">
    <Shield className="w-6 h-6 text-red-600" />
    <div>
      <h3 className="text-lg font-bold text-red-800">Danger Zone</h3>
      <p className="text-sm text-red-700 mb-4">
        Permanently delete your account. This action cannot be undone.
      </p>
      <Button variant="danger">Delete Account</Button>
    </div>
  </div>
</Card>
```

---

## 11. Responsive Design Patterns

### Breakpoint Strategy

```css
/* Tailwind breakpoints used */
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
```

### Common Patterns

**Grid Layouts**:
```jsx
{/* 1 col mobile, 2 col tablet, 4 col desktop */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {items.map(item => <Card>{item}</Card>)}
</div>
```

**Flex Direction**:
```jsx
{/* Stack on mobile, row on desktop */}
<div className="flex flex-col md:flex-row items-start md:items-center gap-4">
  <div className="flex-1">{content}</div>
  <div>{actions}</div>
</div>
```

**Visibility Control**:
```jsx
{/* Hidden on mobile, visible on desktop */}
<div className="hidden lg:flex">
  <Sidebar />
</div>

{/* Visible on mobile only */}
<button className="lg:hidden">
  <Menu />
</button>
```

**Text Sizing**:
```jsx
<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
  Responsive Heading
</h1>
```

---

## 12. Accessibility Considerations

### Keyboard Navigation
- All interactive elements focusable
- Logical tab order
- Visible focus indicators

### ARIA Labels
```jsx
<button aria-label="Send alert to family">
  <Send className="w-5 h-5" />
</button>

<input aria-describedby="email-error" />
<span id="email-error">{error}</span>
```

### Color Contrast
- Text/background ratios meet WCAG AA
- Risk colors tested for color blindness
- Icons supplement color coding

### Screen Reader Support
- Semantic HTML (nav, main, section, article)
- Alt text for images
- Form labels properly associated

---

## 13. Performance Optimizations

### Image Lazy Loading
```jsx
<img src={src} loading="lazy" alt={alt} />
```

### Component Code Splitting
```jsx
const MapIntelligence = lazy(() => import('./pages/MapIntelligence'))

<Suspense fallback={<Loading />}>
  <MapIntelligence />
</Suspense>
```

### CSS Purging
Tailwind automatically removes unused CSS in production build.

### Debounced Search (Future)
```jsx
const debouncedSearch = useDebounce(searchTerm, 300)
```

---

## 14. Future Enhancement Ideas

### Component Library Expansion
- Toast notifications
- Skeleton loaders
- Progress bars
- Date pickers
- Multi-select dropdowns

### Advanced Interactions
- Drag-and-drop family member sorting
- Swipe gestures on mobile
- Keyboard shortcuts
- Dark mode toggle

### Data Visualization
- Chart.js / Recharts integration
- Historical trend graphs
- Heatmaps for regional risk

### Animations
- Framer Motion for page transitions
- Loading spinners
- Success/error animations
- Microinteractions on buttons

---

## Conclusion

This implementation provides a complete, production-ready foundation for Cyclone Sentinel. The design prioritizes:

1. **Clarity**: Information hierarchy optimized for emergency situations
2. **Speed**: Fast load times, minimal clicks to critical actions
3. **Trust**: Transparent AI explanations, professional design
4. **Empathy**: Family-first approach, accessible to all users
5. **Scalability**: Clean component architecture for future growth

All components are documented, reusable, and follow modern React/Tailwind best practices.
