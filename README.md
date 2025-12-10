# Cyclone Sentinel - AI-Powered Climate Intelligence Platform

A comprehensive web application for disaster preparedness that helps individuals, families, and communities stay ahead of extreme weather events like cyclones, floods, and heatwaves.

## Features

### 🎯 Core Features
- **AI-Powered Risk Prediction**: Real-time analysis with 24-48 hour forecasting
- **Time-Travel Disaster Map**: Interactive visualization of past, present, and predicted disaster states
- **Family Safety Network**: Coordinated alert system for family members and neighbors
- **Explainable AI**: Transparent risk analysis with clear reasoning
- **Actionable Guidance**: Context-specific safety checklists and recommendations

### 📱 Pages & Screens

1. **Landing Page**: Marketing page with hero section, features, and CTAs
2. **Authentication**: Login, Signup, and Forgot Password pages
3. **Onboarding Flow**: 3-step wizard for location setup, risk profile, and family network
4. **Dashboard**: Main control center with risk cards, timeline, and action items
5. **Map & Visual Intelligence**: Interactive time-travel map with disaster visualization
6. **Family & Group Safety**: Manage safety network and coordinate alerts
7. **Alerts Center**: Historical alert log with detailed information
8. **Settings**: Profile, location, notifications, and security preferences

## Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite
- **Icons**: Lucide React

## Design System

### Color Palette

**Background Colors**:
- Primary Background: `#F8FAFB`
- Card Background: `#FFFFFF`
- Dark Background: `#E8ECEF`

**Primary Brand Colors** (Teal):
- Main: `#00AFAF`
- Hover: `#008C8C`
- Light: `#E6F7F7`

**Risk Level Colors**:
- Safe/Low: `#10B981` (Green)
- Caution/Medium: `#F59E0B` (Orange)
- Danger/High: `#EF4444` (Red)

### Typography
- Font Family: Inter
- Headings: Bold, high contrast
- Body: Regular, 16px base size

### Components
- Buttons: Primary, Secondary, Danger, Outline, Ghost
- Cards: Default, Elevated, Bordered, with hover states
- Inputs: Full-width, with labels and error states
- Badges: Color-coded for risk levels and statuses
- Modal: Responsive overlay with backdrop

## Project Structure

```
gltch/
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Input.jsx
│   │       ├── Badge.jsx
│   │       └── Modal.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── OnboardingFlow.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MapIntelligence.jsx
│   │   ├── FamilySafety.jsx
│   │   ├── AlertsCenter.jsx
│   │   └── Settings.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## User Flow

### New User Journey
1. **Landing Page** → Explore features and benefits
2. **Sign Up** → Create account
3. **Onboarding** → Complete 3-step setup:
   - Step 1: Set location (pincode, city)
   - Step 2: Configure risk profile (elderly, children, home type, vehicle)
   - Step 3: Add family members (optional)
4. **Dashboard** → Access main app

### Existing User Journey
1. **Login** → Enter credentials
2. **Dashboard** → View current risk status
3. Navigate to:
   - **Map** → Visualize disaster timeline
   - **Family** → Manage safety network
   - **Alerts** → Review alert history
   - **Settings** → Update preferences

## Key UI/UX Patterns

### Emergency Mode (High Risk)
When risk level is HIGH:
- Dashboard emphasizes risk card and action checklist
- Color scheme shifts to red/orange tones
- "Alert Mode" badge displayed prominently
- Secondary UI elements dimmed
- Large "Send Alert to Family" button

### Time-Travel Map
- **Slider Control**: Move between past (-12h) to future (+48h)
- **Visual Feedback**: Color intensity changes with timeline position
- **Path Visualization**:
  - Solid line = historical path
  - Dashed line = predicted path
  - Animated marker = current cyclone position
- **Side Panel**: Shows context-specific information for selected time

### Family Safety Network
- **Status Indicators**: Safe (green), Pending (yellow), No Response (red)
- **Quick Actions**: Send alert to individual or all members
- **Member Cards**: Display name, relation, contact, last alert time
- **Add Member Modal**: Simple form for expanding network

## Responsive Design

All components are mobile-responsive:
- **Desktop**: Full sidebar navigation, multi-column layouts
- **Tablet**: Collapsible sidebar, 2-column layouts
- **Mobile**: Bottom navigation, single-column layouts, hamburger menu

## Demo Credentials

For testing purposes, any credentials will work (demo mode):
- Email: any valid email format
- Password: any password

After login, you'll be redirected to the dashboard or onboarding (for new signups).

## Future Enhancements

### Backend Integration
- Connect to real weather APIs (OpenWeatherMap, Weather.gov)
- Implement user authentication and database
- Store user preferences and alert history
- Real-time WebSocket connections for live updates

### Advanced Features
- **ML Model Integration**: Deploy actual risk prediction models
- **SMS/Email Gateway**: Twilio/SendGrid for real alerts
- **Geolocation Services**: Automatic location detection
- **Multi-language Support**: Localization for regional users
- **Community Features**: Share tips, report local conditions
- **Evacuation Routes**: Integration with mapping APIs
- **IoT Integration**: Connect with home sensors

### Analytics
- User engagement tracking
- Alert effectiveness metrics
- Risk prediction accuracy monitoring
- Regional disaster patterns

## License

This project is currently for demonstration and educational purposes.

## Contact

For questions or feedback, please reach out to the development team.

---

**Built with care for climate resilience and family safety.**
