import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/ui/KPICard';
import { Users, AlertTriangle, Bell, Activity, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { customers, alerts, riskDistributionData, trendData } from '@/data/mockData';
import { colors } from '@/styles/theme';
import Link from 'next/link';

export default function OverviewPage() {
  const highRiskCount = customers.filter(c => c.risk_level === 'HIGH').length;
  const highRiskPct = ((highRiskCount / customers.length) * 100).toFixed(1);
  const avgStress = (customers.reduce((sum, c) => sum + c.risk_score, 0) / customers.length).toFixed(2);

  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
            Portfolio Overview
          </h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>Real-time portfolio health and risk distribution</p>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <KPICard icon={Users} label="Total Customers Monitored" value={customers.length.toLocaleString()} />
          <KPICard icon={AlertTriangle} label="High-Risk Customers" value={`${highRiskPct}%`} trend="up" trendValue="+2.3%" />
          <KPICard icon={Bell} label="New Alerts (24h)" value="47" trend="up" trendValue="+12" />
          <KPICard icon={Activity} label="Avg Financial Stress Score" value={avgStress} trend="up" trendValue="+0.04" />
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px', marginBottom: '32px' }}>
          {/* Risk Distribution */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '16px' }}>
              {riskDistributionData.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', background: item.color, borderRadius: '2px' }} />
                  <span style={{ fontSize: '12px', color: colors.gray700, fontWeight: '500' }}>
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trend Line */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>High-Risk Trend</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.red} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={colors.red} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <Tooltip />
                <Area type="monotone" dataKey="highRisk" stroke={colors.red} strokeWidth={2} fillOpacity={1} fill="url(#colorHigh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Real-Time Alerts Panel */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: colors.darkBlue }}>Real-Time Alerts</h3>
            <Link
              href="/alerts"
              style={{
                padding: '8px 16px',
                background: colors.primary,
                color: colors.white,
                border: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none'
              }}
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${colors.gray200}` }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Customer ID</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Risk Score</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Trigger Reason</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {alerts.slice(0, 5).map((alert, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${colors.gray200}` }}>
                    <td style={{ padding: '14px', fontWeight: '600', color: colors.darkBlue }}>{alert.customer_id}</td>
                    <td style={{ padding: '14px' }}>
                      <span style={{
                        color: alert.risk_score > 0.7 ? colors.red : alert.risk_score > 0.4 ? colors.amber : colors.green,
                        fontWeight: '600'
                      }}>
                        {(alert.risk_score * 100).toFixed(0)}%
                      </span>
                    </td>
                    <td style={{ padding: '14px', color: colors.gray700 }}>{alert.trigger}</td>
                    <td style={{ padding: '14px', color: colors.gray700 }}>
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
