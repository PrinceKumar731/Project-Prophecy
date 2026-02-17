import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { interventions, interventionData } from '@/data/mockData';
import { colors } from '@/styles/theme';

export default function AlertsPage() {
  const successRate = ((interventions.filter(i => i.status === 'Resolved').length / interventions.length) * 100).toFixed(1);

  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
            Alerts & Interventions
          </h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>Track proactive interventions and their outcomes</p>
        </div>

        {/* Success Rate Chart */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}`, marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>
            Intervention Success Rate: {successRate}%
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={interventionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <Tooltip />
              <Bar dataKey="success" fill={colors.green} radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill={colors.amber} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Interventions Table */}
        <div style={{ background: colors.white, borderRadius: '2px', border: `1px solid ${colors.gray200}`, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: colors.darkBlue }}>All Interventions</h3>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead style={{ background: colors.gray100 }}>
                <tr>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Customer ID</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Risk Level</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Trigger Reason</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Action Taken</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Status</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {interventions.map((item, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${colors.gray200}` }}>
                    <td style={{ padding: '16px 24px', fontWeight: '600', color: colors.darkBlue, fontFamily: 'monospace' }}>
                      {item.customer_id}
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <RiskBadge level={item.risk_level} />
                    </td>
                    <td style={{ padding: '16px 24px', color: colors.gray700 }}>{item.trigger}</td>
                    <td style={{ padding: '16px 24px', color: colors.gray700 }}>{item.action}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{
                        padding: '4px 10px',
                        background: item.status === 'Resolved' ? `${colors.green}15` :
                                   item.status === 'Sent' ? `${colors.primary}15` : `${colors.amber}15`,
                        color: item.status === 'Resolved' ? colors.green :
                               item.status === 'Sent' ? colors.primary : colors.amber,
                        fontSize: '11px',
                        fontWeight: '700',
                        borderRadius: '2px'
                      }}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px', color: colors.gray700 }}>
                      {new Date(item.timestamp).toLocaleDateString()}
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
