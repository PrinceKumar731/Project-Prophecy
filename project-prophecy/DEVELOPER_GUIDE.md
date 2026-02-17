# Developer Guide - Project Prophecy

## Architecture Overview

Project Prophecy is built using **Next.js 14** with **TypeScript**, following modern React best practices and enterprise-grade patterns.

### Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: CSS-in-JS (inline styles)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: Next.js App Router

---

## Project Structure Explained

```
project-prophecy/
├── public/                     # Static assets
├── src/
│   ├── components/            # Reusable components
│   │   ├── charts/           # Chart wrapper components (future)
│   │   ├── layout/           # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── DashboardLayout.tsx
│   │   ├── tables/           # Table components (future)
│   │   └── ui/               # Base UI components
│   │       ├── KPICard.tsx
│   │       └── RiskBadge.tsx
│   ├── data/                 # Mock data & data layer
│   │   └── mockData.ts
│   ├── pages/                # Next.js pages (routes)
│   │   ├── _app.tsx         # App wrapper
│   │   ├── _document.tsx    # HTML document
│   │   ├── index.tsx        # Landing page (/)
│   │   ├── login.tsx        # Login (/login)
│   │   ├── overview.tsx     # Dashboard (/overview)
│   │   ├── customers/
│   │   │   ├── index.tsx    # Customer list
│   │   │   └── [id].tsx     # Customer detail (dynamic)
│   │   ├── alerts.tsx
│   │   ├── analytics.tsx
│   │   └── model.tsx
│   ├── styles/               # Global styles & theme
│   │   ├── globals.css
│   │   └── theme.ts
│   └── types/                # TypeScript definitions
│       └── index.ts
├── README.md
├── DEPLOYMENT.md
├── package.json
└── tsconfig.json
```

---

## Component Guidelines

### Creating New Components

1. **Location**: Place in appropriate directory
   - Layout components → `components/layout/`
   - UI components → `components/ui/`
   - Chart components → `components/charts/`

2. **Naming Convention**: PascalCase
   - File: `MyComponent.tsx`
   - Component: `export const MyComponent`

3. **TypeScript**: Always type props
```typescript
interface MyComponentProps {
  title: string;
  count: number;
  onAction?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, count, onAction }) => {
  // Component logic
};
```

---

## Adding New Pages

### Simple Page

1. Create file in `src/pages/`
```typescript
// src/pages/newpage.tsx
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function NewPage() {
  return (
    <DashboardLayout>
      <div style={{ padding: '32px' }}>
        <h1>New Page</h1>
      </div>
    </DashboardLayout>
  );
}
```

2. Add route to Navbar (`src/components/layout/Navbar.tsx`)

### Dynamic Page

For pages with URL parameters (e.g., `/items/[id]`):

```typescript
// src/pages/items/[id].tsx
import { useRouter } from 'next/router';

export default function ItemDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  
  return <div>Item ID: {id}</div>;
}
```

---

## Styling Guidelines

### Theme Usage

Always import and use theme colors:

```typescript
import { colors, fonts } from '@/styles/theme';

const myStyle = {
  background: colors.white,
  color: colors.darkBlue,
  fontFamily: fonts.primary
};
```

### Color Palette

- `colors.primary` - Blue (#1F4FD8)
- `colors.darkBlue` - Dark Blue (#0B1C2D)
- `colors.white` - White (#FFFFFF)
- `colors.green` - Success/Low Risk (#2ECC71)
- `colors.amber` - Warning/Medium Risk (#F1C40F)
- `colors.red` - Danger/High Risk (#E74C3C)
- `colors.gray100` through `colors.gray900` - Gray scale

### Responsive Design

Use grid with `repeat(auto-fit, minmax(...))`:

```typescript
<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '20px'
}}>
  {/* Cards */}
</div>
```

---

## Data Layer

### Using Mock Data

```typescript
import { customers, transactions, alerts } from '@/data/mockData';

// In your component
const highRiskCustomers = customers.filter(c => c.risk_level === 'HIGH');
```

### Adding New Mock Data

Edit `src/data/mockData.ts`:

```typescript
export const newDataSet = [
  { id: 1, name: 'Example' },
  // ... more items
];
```

### Future: Connecting to API

Replace mock data with API calls:

```typescript
// Before (mock)
import { customers } from '@/data/mockData';

// After (API)
const [customers, setCustomers] = useState([]);

useEffect(() => {
  fetch('/api/customers')
    .then(res => res.json())
    .then(data => setCustomers(data));
}, []);
```

---

## Chart Integration

### Using Recharts

All charts use Recharts library:

```typescript
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={myData}>
    <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="value" fill={colors.primary} />
  </BarChart>
</ResponsiveContainer>
```

### Available Chart Types

- `BarChart` - Bar charts
- `LineChart` - Line charts
- `AreaChart` - Area charts
- `PieChart` - Pie/Donut charts
- `RadialBarChart` - Radial/gauge charts

---

## State Management

### Component State

Use React hooks for local state:

```typescript
const [isOpen, setIsOpen] = useState(false);
const [data, setData] = useState<Customer[]>([]);
```

### Future: Global State

For complex state, consider:
- **Zustand** (lightweight)
- **Redux Toolkit** (enterprise)
- **React Context** (simple sharing)

---

## TypeScript Best Practices

### Always Define Types

```typescript
// Define interfaces
interface Customer {
  customer_id: string;
  risk_score: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
}

// Use in components
const customer: Customer = { ... };
```

### Import Types

```typescript
import { Customer, RiskLevel } from '@/types';
```

---

## Testing (Future Enhancement)

### Unit Tests (Jest + React Testing Library)

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

Example test:
```typescript
import { render, screen } from '@testing-library/react';
import { KPICard } from '@/components/ui/KPICard';

test('renders KPI card with value', () => {
  render(<KPICard label="Test" value="123" icon={Activity} />);
  expect(screen.getByText('123')).toBeInTheDocument();
});
```

---

## Performance Optimization

### Code Splitting

Next.js automatically code-splits. For manual control:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <div>Loading...</div>
});
```

### Memoization

Prevent unnecessary re-renders:

```typescript
import { useMemo, useCallback } from 'react';

const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

const handleClick = useCallback(() => {
  doSomething();
}, []);
```

---

## Accessibility

### Best Practices

1. Use semantic HTML
2. Add ARIA labels where needed
3. Ensure keyboard navigation
4. Maintain color contrast ratios

Example:
```typescript
<button
  aria-label="View customer details"
  onClick={handleView}
>
  View
</button>
```

---

## Git Workflow

### Branch Naming

- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `refactor/component-name` - Refactoring
- `docs/update-readme` - Documentation

### Commit Messages

Follow conventional commits:
```
feat: add customer export functionality
fix: resolve navigation bug on mobile
refactor: optimize chart rendering
docs: update API integration guide
```

---

## Troubleshooting

### Common Issues

**Issue**: Module not found
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules .next
npm install
```

**Issue**: TypeScript errors
```bash
# Solution: Rebuild TypeScript
npm run build
```

**Issue**: Port already in use
```bash
# Solution: Kill process on port 3000
npx kill-port 3000
```

---

## Code Style

### Formatting

Use consistent formatting:
- Indent: 2 spaces
- Line length: 100-120 characters
- Semicolons: Required
- Quotes: Single quotes for strings

### ESLint (Future)

Add ESLint configuration:
```bash
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

---

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **TypeScript Handbook**: https://www.typescriptlang.org/docs
- **Recharts Documentation**: https://recharts.org/en-US
- **Lucide Icons**: https://lucide.dev

---

## Support

For development questions:
- Internal Wiki: [Link to wiki]
- Slack Channel: #project-prophecy-dev
- Email: dev-team@projectprophecy.com

---

**Happy Coding!** 🚀
