# Project Prophecy - Quick Reference

## 🚀 Getting Started (2 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# Visit: http://localhost:3000
```

---

## 📍 Application Routes

| URL | Page | Purpose |
|-----|------|---------|
| `/` | Landing Page | Marketing page with CTA |
| `/login` | Login | Authentication |
| `/overview` | Dashboard | Portfolio KPIs & alerts |
| `/customers` | Customer List | Browse all customers |
| `/customers/CUST10001` | Customer Detail | Individual analysis |
| `/alerts` | Alerts | Intervention tracking |
| `/analytics` | Analytics | Portfolio insights |
| `/model` | Model Trust | ML performance metrics |

---

## 🎨 Design System Quick Reference

### Colors
```typescript
import { colors } from '@/styles/theme';

colors.primary    // #1F4FD8 (Blue)
colors.darkBlue   // #0B1C2D (Dark Blue)
colors.green      // #2ECC71 (Low Risk)
colors.amber      // #F1C40F (Medium Risk)
colors.red        // #E74C3C (High Risk)
colors.white      // #FFFFFF
colors.gray100    // #F8F9FA (Light Gray)
```

### Typography
```typescript
import { fonts } from '@/styles/theme';

fontFamily: fonts.primary  // 'IBM Plex Sans', sans-serif
```

---

## 🧩 Key Components

### Layout
```typescript
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
```

### UI Components
```typescript
import { KPICard } from '@/components/ui/KPICard';
import { RiskBadge } from '@/components/ui/RiskBadge';
```

### Usage Example
```typescript
<KPICard
  icon={Users}
  label="Total Customers"
  value="250"
  trend="up"
  trendValue="+5%"
/>

<RiskBadge level="HIGH" />  // or "MEDIUM" or "LOW"
```

---

## 📊 Data Access

### Mock Data
```typescript
import { 
  customers,      // Customer[]
  transactions,   // Transaction[]
  alerts,         // Alert[]
  interventions   // Intervention[]
} from '@/data/mockData';
```

### Chart Data
```typescript
import {
  riskDistributionData,
  trendData,
  geographyData,
  productData,
  interventionData,
  modelPerformanceData,
  featureImportanceData
} from '@/data/mockData';
```

---

## 🔧 Common Tasks

### Adding a New Page

1. Create file: `src/pages/mypage.tsx`
2. Add DashboardLayout wrapper
3. Update Navbar links if needed

```typescript
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function MyPage() {
  return (
    <DashboardLayout>
      <div style={{ padding: '32px' }}>
        <h1>My New Page</h1>
      </div>
    </DashboardLayout>
  );
}
```

### Adding a New Component

1. Create file: `src/components/ui/MyComponent.tsx`
2. Define props interface
3. Export component

```typescript
import React from 'react';
import { colors } from '@/styles/theme';

interface MyComponentProps {
  title: string;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
  return <div style={{ color: colors.primary }}>{title}</div>;
};
```

### Using Charts

```typescript
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { colors } from '@/styles/theme';

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={myData}>
    <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke={colors.gray700} />
    <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
    <Tooltip />
    <Bar dataKey="value" fill={colors.primary} radius={[4, 4, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```

---

## 🎯 Demo Flow

Perfect demo path through the application:

1. **/** → Landing page with hero
2. **/login** → Login screen
3. **/overview** → See portfolio health
4. **/customers** → Browse risk customers
5. **/customers/CUST10001** → Deep dive with explainability
6. → Click "Send Reminder" (intervention action)
7. **/alerts** → View intervention tracking
8. **/analytics** → Portfolio-level insights
9. **/model** → Model trust & performance

---

## 📦 Build Commands

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint (if configured)
```

---

## 🐛 Quick Fixes

**Server won't start?**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**TypeScript errors?**
```bash
npm run build  # This will show actual errors
```

**Port 3000 in use?**
```bash
npx kill-port 3000
npm run dev
```

---

## 📁 File Structure at a Glance

```
src/
├── components/
│   ├── layout/          → Navbar, Sidebar, DashboardLayout
│   └── ui/              → KPICard, RiskBadge
├── data/
│   └── mockData.ts      → All mock data
├── pages/
│   ├── index.tsx        → Landing (/)
│   ├── login.tsx        → Login (/login)
│   ├── overview.tsx     → Dashboard (/overview)
│   ├── customers/
│   │   ├── index.tsx    → List (/customers)
│   │   └── [id].tsx     → Detail (/customers/:id)
│   ├── alerts.tsx       → Alerts (/alerts)
│   ├── analytics.tsx    → Analytics (/analytics)
│   └── model.tsx        → Model (/model)
├── styles/
│   ├── globals.css      → Global styles
│   └── theme.ts         → Colors & fonts
└── types/
    └── index.ts         → TypeScript types
```

---

## 🎓 Learning Resources

- Next.js: https://nextjs.org/docs
- TypeScript: https://www.typescriptlang.org/docs
- Recharts: https://recharts.org
- React: https://react.dev

---

## ✅ Checklist for New Developers

- [ ] Node.js 18+ installed
- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Navigate through demo flow
- [ ] Read DEVELOPER_GUIDE.md
- [ ] Review components in `/src/components`
- [ ] Check mock data in `/src/data/mockData.ts`
- [ ] Understand routing in `/src/pages`

---

**Welcome to Project Prophecy!** 🎯

For detailed information, see:
- **README.md** - Project overview
- **DEVELOPER_GUIDE.md** - Comprehensive development guide
- **DEPLOYMENT.md** - Deployment instructions
