# Design Guidelines: Condominium AI Assistant

## 1. Brand Identity

**Purpose**: A trusted, professional platform where condominium residents get instant answers to building rules and policies through conversational AI.

**Aesthetic Direction**: **Professional/Editorial** - Clean, trustworthy, institutional yet approachable. Think banking app meets helpful concierge. The app must feel secure and authoritative (handling sensitive building information) while remaining warm and accessible for all age groups.

**Memorable Element**: The AI avatar - a friendly, abstract building icon that "speaks" with subtle animations. This creates personality without being childish.

## 2. Navigation Architecture

**Root Navigation**: Role-based dashboard with drawer navigation

**Authentication Flow**:
- Login screen (SSO + email/password)
- Role determines home screen (Admin vs Resident)

**Resident Screens** (Stack):
1. Chat Home - Main conversational interface
2. History - Past conversations
3. Profile - User settings, building info, logout

**Admin Screens** (Drawer Navigation):
1. Dashboard - Overview, stats
2. Documents - Upload/manage building docs
3. Residents - User management
4. Activity Log - Question history across all users
5. Settings - Building profile, admin tools

## 3. Screen-by-Screen Specifications

### Login Screen
- **Purpose**: Secure tenant-specific authentication
- **Layout**:
  - Top: Building logo placeholder (40% screen height)
  - Middle: Login form (email, password)
  - Bottom: "Forgot password?" link
- **Header**: None (full-screen form)
- **Components**: TextInput (email, password), primary Button, subtle TextLink
- **Safe Area**: Top: insets.top + 60px, Bottom: insets.bottom + 40px

### Chat Home (Resident)
- **Purpose**: Ask questions about building rules/policies
- **Layout**:
  - Header: Transparent, building name, menu icon (right)
  - Main: Scrollable chat messages (FlatList)
  - Bottom: Fixed input bar with send button
- **Components**: Message bubbles (user/AI differentiated), TextInput with send icon, AI avatar
- **Safe Area**: Top: headerHeight + 24px, Bottom: insets.bottom + 24px
- **Empty State**: Illustration with suggested starter questions ("Ask about pet policies", "Pool hours", "Parking rules")

### History (Resident)
- **Purpose**: Browse past conversations
- **Layout**:
  - Header: Default navigation, "Conversation History" title
  - Main: Scrollable list of conversation cards
- **Components**: Card with date, first question preview, timestamp
- **Empty State**: "No conversations yet" illustration
- **Safe Area**: Top: 24px, Bottom: insets.bottom + 24px

### Dashboard (Admin)
- **Purpose**: Overview of system usage and alerts
- **Layout**:
  - Header: Drawer toggle (left), building name, notification bell (right)
  - Main: ScrollView with stat cards
- **Components**: Metric cards (total residents, active chats, documents uploaded), quick action buttons
- **Safe Area**: Top: headerHeight + 24px, Bottom: insets.bottom + 24px

### Documents (Admin)
- **Purpose**: Manage building knowledge base
- **Layout**:
  - Header: Back button (left), "Documents", upload button (right)
  - Main: Scrollable document list
  - Floating: FAB for upload
- **Components**: Document cards (name, type, date, version), upload modal
- **Empty State**: "Upload your first document" illustration
- **Safe Area**: Top: 24px, Bottom: insets.bottom + 80px (FAB clearance)

### Residents (Admin)
- **Purpose**: User access management
- **Layout**:
  - Header: Back, "Residents", add button (right), search bar
  - Main: Searchable list of users
- **Components**: User cards (avatar, name, email, role badge), add/edit modals
- **Safe Area**: Top: 24px, Bottom: insets.bottom + 24px

## 4. Color Palette

**Primary**: #1E3A8A (Deep Navy Blue) - Trust, security, professionalism
**Primary Light**: #3B82F6 - Interactive elements
**Accent**: #10B981 (Success Green) - AI responses, confirmations
**Warning**: #F59E0B - Alerts, important notices
**Background**: #F8FAFC (Soft Gray) - Main app background
**Surface**: #FFFFFF - Cards, modals
**Text Primary**: #1E293B
**Text Secondary**: #64748B
**Border**: #E2E8F0
**AI Bubble**: #EEF2FF (Soft Indigo)
**User Bubble**: #F1F5F9 (Neutral Gray)

## 5. Typography

**Font**: System default (SF Pro for iOS, Roboto for Android) - Maximum legibility for all ages
**Type Scale**:
- Title: 28px, Bold
- Headline: 20px, Semibold
- Body: 16px, Regular
- Caption: 14px, Regular
- Label: 12px, Medium

## 6. Visual Design

- **Icons**: Feather icons for consistency
- **Cards**: 12px border radius, subtle border (#E2E8F0), no shadow
- **Buttons**: 8px border radius, solid fills
- **Floating Action Button**: 56px circle, primary color, shadow (offset: 0,2 / opacity: 0.10 / radius: 2)
- **Chat Bubbles**: 16px border radius, differentiated by color (AI vs User)
- **Feedback**: Ripple effect on all touchables

## 7. Assets to Generate

**icon.png** - Building silhouette with chat bubble overlay
- WHERE USED: App icon, splash screen

**splash-icon.png** - Simplified building mark
- WHERE USED: Loading screen

**ai-avatar.png** - Friendly abstract building character (geometric, minimal)
- WHERE USED: Chat bubbles, empty states, admin dashboard

**empty-chat.png** - Person looking at phone with floating question marks
- WHERE USED: Chat home empty state

**empty-history.png** - Empty clipboard with magnifying glass
- WHERE USED: History screen empty state

**empty-documents.png** - Folder with upload arrow
- WHERE USED: Documents screen empty state (admin)

**login-illustration.png** - Abstract building skyline
- WHERE USED: Login screen background/header

**welcome-residents.png** - Diverse group of people in building lobby
- WHERE USED: Onboarding screen for residents