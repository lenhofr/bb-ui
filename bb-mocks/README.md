# Law Firm Content Platform - UI Mockups

A Next.js application showcasing interactive UI mockups for the three main components of the Law Firm Content Platform.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the mockups.

## 📋 What's Included

This project contains interactive mockups for:

### 1. **Admin Portal**
- **Purpose**: Internal operations dashboard for platform administrators
- **Features**: Client management, content oversight, analytics, billing
- **Users**: Platform admins, content managers, customer success team

### 2. **Customer Portal** 
- **Purpose**: Law firm client interface for content management
- **Features**: Content review/approval, publishing calendar, performance analytics
- **Users**: Law firm partners, associates, marketing coordinators

### 3. **Demo/Marketing Site**
- **Purpose**: Public-facing website for lead generation and showcasing benefits  
- **Features**: Before/after comparisons, feature highlights, success stories, ROI calculator
- **Users**: Prospective law firm clients

## 🎨 Technology Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Build Tool**: Turbopack (experimental)

## 🧭 Navigation

The application starts with a main menu where you can:

1. Click any of the three component cards to view the respective mockup
2. Use the "Back to Menu" button (top-right) to return to the main selection screen
3. Navigate between different sections within each mockup using the sidebar navigation

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles with Tailwind CSS
│   ├── layout.tsx          # Root layout component
│   └── page.tsx            # Main navigation page
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   ├── AdminPortal.tsx     # Admin dashboard mockup
│   ├── CustomerPortal.tsx  # Law firm client interface mockup
│   └── DemoSite.tsx        # Marketing website mockup
└── lib/
    └── utils.ts            # Utility functions
```

## ✨ Key Features

### Interactive Elements
- **Tabbed Navigation**: Switch between different sections within each portal
- **Dynamic Content**: Realistic data and metrics for demonstration
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface using shadcn/ui components

### Sample Data Includes
- Client management interfaces with mock law firms
- Content review workflows with sample legal articles  
- Performance metrics and analytics dashboards
- Before/after website transformation examples

## 🎯 Mockup Details

### Admin Portal Sections
- **Dashboard**: Key metrics, recent activity, system performance
- **Client Management**: Active law firms, subscription status, traffic results
- **Content Oversight**: Review queue, compliance status, content analytics

### Customer Portal Sections  
- **Dashboard**: Traffic metrics, recent content, publishing calendar
- **Content Review**: Pending approvals, content preview, editing interface
- **Analytics**: Performance tracking, top content, engagement metrics

### Demo Site Sections
- **Hero Section**: Value proposition and call-to-action
- **Before/After Demo**: Interactive website transformation showcase
- **Features**: Platform capabilities and benefits
- **Success Stories**: Client testimonials and results
- **ROI Calculator**: Lead generation tool mockup

## 🛠 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📝 Notes

- These are **static mockups** - no backend functionality is implemented
- Data is hardcoded for demonstration purposes
- Components are built with reusability and extensibility in mind
- Follows Next.js 15 App Router conventions
- Uses TypeScript for type safety and better development experience

## 🔗 Related Documentation

See the `docs/` directory in the parent repository for:
- Complete system architecture documentation
- Individual component specifications
- Infrastructure and deployment guides
- Development roadmap and planning

## 🎨 Design System

The mockups use a consistent design system with:
- **Colors**: Blue primary (#2563eb), gray neutrals, green success, red error
- **Typography**: System font stack with clear hierarchy
- **Spacing**: Tailwind CSS spacing scale (4px base unit)
- **Components**: shadcn/ui for consistency and accessibility
- **Icons**: Lucide React for a cohesive icon set

---

**Note**: This is a mockup application for visualization and planning purposes. The actual Law Firm Content Platform will be built as separate microservices following the architecture documented in the `docs/` directory.
