# Project Prophecy

**Financial Stress Early Warning System**

Predicting financial stress before delinquency occurs through advanced AI-powered risk analysis and explainable insights.

---

## 🎯 Overview

Project Prophecy is an enterprise-grade banking platform designed for risk analysts, collections teams, and operations teams to monitor real-time customer financial stress, explain model decisions, and trigger proactive interventions.

### Key Features

- **Early Risk Detection**: Real-time monitoring of customer financial health with predictive risk scoring
- **Explainable AI**: Transparent model decisions with detailed risk driver analysis
- **Proactive Interventions**: Automated alerts and recommended actions for at-risk customers
- **Portfolio Analytics**: Comprehensive insights across geography, products, and time
- **Model Trust**: Full transparency into ML model performance and reliability

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/project-prophecy.git

# Navigate to project directory
cd project-prophecy

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📁 Project Structure

```
project-prophecy/
├── public/                  # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── charts/        # Chart components (Recharts wrappers)
│   │   ├── layout/        # Navbar, Sidebar, Footer
│   │   ├── tables/        # Table components
│   │   └── ui/            # Base UI components (KPICard, RiskBadge, etc.)
│   ├── data/              # Mock data and schemas
│   ├── pages/             # Next.js pages (routes)
│   │   ├── index.tsx      # Landing page (/)
│   │   ├── login.tsx      # Login page (/login)
│   │   ├── overview.tsx   # Dashboard (/overview)
│   │   ├── customers/     # Customer routes
│   │   │   ├── index.tsx  # Customer list (/customers)
│   │   │   └── [id].tsx   # Customer detail (/customers/:id)
│   │   ├── alerts.tsx     # Alerts & Interventions (/alerts)
│   │   ├── analytics.tsx  # Portfolio Analytics (/analytics)
│   │   └── model.tsx      # Model Monitoring (/model)
│   ├── styles/            # Global styles
│   └── types/             # TypeScript type definitions
├── README.md
├── package.json
└── tsconfig.json
```

---

## 🗺️ Application Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing Page | Public marketing page with CTA |
| `/login` | Authentication | Secure login for bank staff |
| `/overview` | Dashboard | Portfolio-level KPIs and alerts |
| `/customers` | Customer Explorer | Searchable customer risk table |
| `/customers/:id` | Customer Detail | Individual risk analysis & explainability |
| `/alerts` | Alerts & Interventions | Operational action tracking |
| `/analytics` | Portfolio Analytics | Management-level insights |
| `/model` | Model Monitoring | ML model performance & trust metrics |

---

## 🎨 Design System

### Color Palette

- **Background**: `#FFFFFF` (White)
- **Primary**: `#1F4FD8` (Blue)
- **Dark Blue**: `#0B1C2D` (Navbar, Sidebar)
- **Risk Colors**:
  - Green `#2ECC71` → Low Risk
  - Amber `#F1C40F` → Medium Risk
  - Red `#E74C3C` → High Risk

### Typography

- **Font Family**: IBM Plex Sans, -apple-system, sans-serif
- **Style**: Clean, enterprise-grade sans-serif

### Visual Style

Inspired by enterprise banking platforms (JPMorgan, AWS Console, Stripe) with:
- Card-based layout
- Grid system
- Minimal, high-signal UI
- Professional color coding

---

## 📊 Data Schemas

### Customer

```typescript
{
  customer_id: string;
  risk_score: number;        // 0.0 - 1.0
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  stress_trajectory: 'IMPROVING' | 'STABLE' | 'WORSENING';
  last_updated: string;      // ISO timestamp
  balance: number;
  salary_delay_days: number;
  credit_utilization: number;
  failed_payments: number;
  cibil_score: number;
}
```

### Transaction

```typescript
{
  transaction_id: string;
  customer_id: string;
  risk_factor: number;       // 0.0 - 1.0
  timestamp: string;         // ISO timestamp
  amount: number;
  trigger: string;
}
```

### Model Metrics

```typescript
{
  auc: number;
  last_retrained: string;
  data_drift: 'LOW' | 'MEDIUM' | 'HIGH';
  latency_ms: number;
}
```

---

## 🎬 Demo Flow

The application supports the following narrative:

1. **Landing Page** → User arrives at marketing page
2. **Login** → Secure authentication
3. **Overview** → Portfolio health snapshot
4. **Customer Explorer** → Browse at-risk customers
5. **Customer Detail** → Deep dive with explainability
6. **Intervention** → Take proactive action
7. **Analytics** → Portfolio-level insights
8. **Model Trust** → Validate AI reliability

---

## 🔒 Security Features

- Role-based access control (Risk Analyst, Admin, Collections, Operations)
- Secure authentication flow
- Session management
- Data privacy considerations

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **UI Library**: React 18
- **Charts**: Recharts
- **Icons**: Lucide React
- **Styling**: CSS-in-JS (inline styles for portability)

---

## 📈 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time WebSocket updates
- [ ] Advanced filtering and search
- [ ] Export capabilities (PDF, Excel)
- [ ] Custom alert rules engine
- [ ] A/B testing for interventions
- [ ] Mobile app version

---

## 👥 Team & Support

**Developed for**: Enterprise Banking Risk Management Teams

**Target Users**: 
- Risk Analysts
- Collections Teams
- Operations Managers
- Portfolio Managers

**Support**: contact@projectprophecy.com

---

## 📄 License

Proprietary - All Rights Reserved

---

## 🙏 Acknowledgments

Built with enterprise-grade design principles inspired by leading financial institutions and cloud platforms.

---

**Project Prophecy** - Predicting financial stress before delinquency occurs.
