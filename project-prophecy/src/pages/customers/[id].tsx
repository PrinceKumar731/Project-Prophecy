import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { Send, Edit, Eye, CheckCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';
import { customers, stressTimelineData, interventions } from '@/data/mockData';
import { colors } from '@/styles/theme';

export default function CustomerDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [actionStatus, setActionStatus] = useState<string | null>(null);

  const customer = customers.find(c => c.customer_id === id);

  if (!customer) {
    return (
      <DashboardLayout>
        <div style={{ padding: '32px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', color: colors.gray700 }}>Customer not found</h2>
          <Link href="/customers" style={{ color: colors.primary, marginTop: '16px', display: 'inline-block' }}>
            ← Back to Customer Explorer
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const riskDrivers = [
    { driver: 'Salary Delay', score: 28 + Math.floor(customer.risk_score * 20) },
    { driver: 'Balance Drop', score: 24 + Math.floor(customer.risk_score * 15) },
    { driver: 'Credit Utilization Spike', score: 19 + Math.floor(customer.risk_score * 18) },
    { driver: 'Failed Auto-debit', score: 16 + Math.floor(customer.risk_score * 12) },
    { driver: 'Transaction Anomaly', score: 13 + Math.floor(customer.risk_score * 10) }
  ];

  const handleAction = (action: string) => {
    setActionStatus(`${action} initiated for ${customer.customer_id}`);
    setTimeout(() => setActionStatus(null), 3000);
  };

  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        {/* Header */}
        <Link
          href="/customers"
          style={{
            background: 'none',
            border: 'none',
            color: colors.primary,
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '24px',
            display: 'inline-block',
            textDecoration: 'none'
          }}
        >
          ← Back to Explorer
        </Link>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '8px', letterSpacing: '-0.5px', fontFamily: 'monospace' }}>
              {customer.customer_id}
            </h1>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <RiskBadge level={customer.risk_level} />
              <span style={{
                fontSize: '13px',
                color: colors.gray700,
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                Last Updated: {new Date(customer.last_updated).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {actionStatus && (
          <div style={{
            background: `${colors.green}15`,
            border: `1px solid ${colors.green}`,
            color: colors.green,
            padding: '12px 16px',
            borderRadius: '2px',
            marginBottom: '20px',
            fontSize: '13px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <CheckCircle size={16} /> {actionStatus}
          </div>
        )}

        {/* Risk Visualization Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px', marginBottom: '32px' }}>
          {/* CIBIL-style Gauge */}
          <div style={{ background: colors.white, padding: '32px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '24px', color: colors.darkBlue }}>Financial Stress Meter</h3>
            
            <div style={{ position: 'relative', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="70%"
                  outerRadius="100%"
                  data={[{ value: customer.risk_score * 100, fill: customer.risk_score > 0.7 ? colors.red : customer.risk_score > 0.4 ? colors.amber : colors.green }]}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar minAngle={15} dataKey="value" cornerRadius={10} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -20%)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '42px', fontWeight: '700', color: colors.darkBlue, letterSpacing: '-1px' }}>
                  {(customer.risk_score * 100).toFixed(0)}
                </div>
                <div style={{ fontSize: '13px', color: colors.gray700, marginTop: '4px' }}>Risk Score</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', fontSize: '11px', fontWeight: '600' }}>
              <span style={{ color: colors.green }}>0 SAFE</span>
              <span style={{ color: colors.amber }}>50 WATCH</span>
              <span style={{ color: colors.red }}>100 HIGH</span>
            </div>
          </div>

          {/* Stress Trend */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Stress Trajectory</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={stressTimelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke={colors.gray700} />
                <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} stroke={colors.gray700} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke={colors.red}
                  strokeWidth={3}
                  dot={{ fill: colors.red, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Status Bar */}
        {(() => {
          const customerIntervention = interventions.find(i => i.customer_id === id);
          if (customerIntervention) {
            const baseTimestamp = new Date(customerIntervention.timestamp);
            const pendingTime = new Date(baseTimestamp.getTime() - 3600000); // 1 hour before
            const sentTime = new Date(baseTimestamp.getTime() - 1800000); // 30 mins before
            const resolvedTime = baseTimestamp;
            
            // Determine which statuses to display based on current status
            let statusHistory = [];
            
            if (customerIntervention.status === 'Pending') {
              statusHistory = [
                { status: 'Pending', timestamp: pendingTime, color: colors.amber, isCompleted: false }
              ];
            } else if (customerIntervention.status === 'Sent') {
              statusHistory = [
                { status: 'Pending', timestamp: pendingTime, color: colors.amber, isCompleted: true },
                { status: 'Sent', timestamp: sentTime, color: colors.primary, isCompleted: false }
              ];
            } else if (customerIntervention.status === 'Resolved') {
              statusHistory = [
                { status: 'Pending', timestamp: pendingTime, color: colors.amber, isCompleted: true },
                { status: 'Sent', timestamp: sentTime, color: colors.primary, isCompleted: true },
                { status: 'Resolved', timestamp: resolvedTime, color: colors.green, isCompleted: true }
              ];
            }
            
            return (
              <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}`, marginBottom: '32px' }}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '12px', color: colors.gray700, fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Latest Action
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: colors.darkBlue, marginBottom: '4px' }}>
                    {customerIntervention.action}
                  </div>
                  <div style={{ fontSize: '12px', color: colors.gray700 }}>
                    Trigger: {customerIntervention.trigger}
                  </div>
                </div>
                
                <div style={{ borderTop: `1px solid ${colors.gray200}`, paddingTop: '16px' }}>
                  <div style={{ fontSize: '12px', color: colors.gray700, fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Status History
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
                    {statusHistory.map((item, index) => (
                      <div key={index}>
                        {/* Vertical Connector line */}
                        {index > 0 && (
                          <div style={{
                            width: '2px',
                            height: '12px',
                            background: colors.gray300,
                            marginLeft: '20px',
                            marginBottom: '8px'
                          }} />
                        )}
                        
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '12px' }}>
                          {/* Status Indicator Dot */}
                          <div style={{
                            minWidth: '40px',
                            display: 'flex',
                            justifyContent: 'center',
                            paddingTop: '2px'
                          }}>
                            <div style={{
                              width: '16px',
                              height: '16px',
                              borderRadius: '50%',
                              background: item.isCompleted ? item.color : colors.gray300,
                              border: `2px solid ${item.color}`,
                              opacity: item.isCompleted ? 1 : 0.5
                            }} />
                          </div>
                          
                          {/* Content */}
                          <div style={{ flex: 1, paddingTop: '0px' }}>
                            <div style={{
                              padding: '8px 12px',
                              background: item.isCompleted ? `${item.color}10` : `${colors.gray200}10`,
                              color: item.isCompleted ? item.color : colors.gray700,
                              fontSize: '12px',
                              fontWeight: '700',
                              borderRadius: '2px',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              marginBottom: '6px',
                              border: `1px solid ${item.isCompleted ? item.color + '30' : colors.gray300}`,
                              display: 'inline-block'
                            }}>
                              {item.status}
                            </div>
                            
                            {/* Timestamp */}
                            <div style={{ marginTop: '4px' }}>
                              <div style={{ fontSize: '11px', color: colors.gray700 }}>
                                {item.timestamp.toLocaleDateString()} at {item.timestamp.toLocaleTimeString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          }
          return null;
        })()}

        {/* Explainability Section */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}`, marginBottom: '32px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>
            Risk Drivers - Explainability
          </h3>
          <p style={{ fontSize: '13px', color: colors.gray700, marginBottom: '24px' }}>
            Top factors contributing to the financial stress score for this customer
          </p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={riskDrivers} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <YAxis dataKey="driver" type="category" width={160} tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <Tooltip />
              <Bar dataKey="score" fill={colors.primary} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div style={{ marginTop: '24px', padding: '20px', background: colors.gray100, borderRadius: '2px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', fontSize: '13px' }}>
              <div>
                <div style={{ color: colors.gray700, marginBottom: '4px' }}>Salary Delay</div>
                <div style={{ fontWeight: '700', color: colors.darkBlue }}>{customer.salary_delay_days} days</div>
              </div>
              <div>
                <div style={{ color: colors.gray700, marginBottom: '4px' }}>Credit Utilization</div>
                <div style={{ fontWeight: '700', color: colors.darkBlue }}>{customer.credit_utilization}%</div>
              </div>
              <div>
                <div style={{ color: colors.gray700, marginBottom: '4px' }}>Failed Payments</div>
                <div style={{ fontWeight: '700', color: colors.darkBlue }}>{customer.failed_payments}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>
            Intervention Actions
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => handleAction('Payment Reminder')}
              style={{
                padding: '14px 20px',
                background: colors.primary,
                color: colors.white,
                border: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}
            >
              <Send size={16} /> Send Reminder
            </button>
            
            <button
              onClick={() => handleAction('Loan Restructuring')}
              style={{
                padding: '14px 20px',
                background: colors.amber,
                color: colors.white,
                border: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}
            >
              <Edit size={16} /> Offer Restructuring
            </button>
            
            <button
              onClick={() => handleAction('Monitoring')}
              style={{
                padding: '14px 20px',
                background: colors.gray700,
                color: colors.white,
                border: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}
            >
              <Eye size={16} /> Mark as Monitor
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
