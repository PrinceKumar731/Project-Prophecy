import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { Search, Eye, TrendingUp, TrendingDown } from 'lucide-react';
import { customers } from '@/data/mockData';
import { colors } from '@/styles/theme';
import { RiskLevel, TrajectoryType } from '@/types';

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<RiskLevel | 'ALL'>('ALL');
  const [filterTrajectory, setFilterTrajectory] = useState<TrajectoryType | 'ALL'>('ALL');

  const filtered = customers.filter(c => {
    const matchesSearch = c.customer_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'ALL' || c.risk_level === filterLevel;
    const matchesTrajectory = filterTrajectory === 'ALL' || c.stress_trajectory === filterTrajectory;
    return matchesSearch && matchesLevel && matchesTrajectory;
  });

  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
            Customer Risk Explorer
          </h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>Monitor and analyze individual customer risk profiles</p>
        </div>

        {/* Filters */}
        <div style={{
          background: colors.white,
          padding: '24px',
          borderRadius: '2px',
          border: `1px solid ${colors.gray200}`,
          marginBottom: '20px'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: colors.gray700 }}>
                SEARCH CUSTOMER
              </label>
              <div style={{ position: 'relative' }}>
                <Search size={16} color={colors.gray700} style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Enter Customer ID..."
                  style={{
                    width: '100%',
                    padding: '10px 10px 10px 38px',
                    border: `1px solid ${colors.gray300}`,
                    borderRadius: '2px',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: colors.gray700 }}>
                RISK LEVEL
              </label>
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value as RiskLevel | 'ALL')}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${colors.gray300}`,
                  borderRadius: '2px',
                  fontSize: '13px',
                  outline: 'none',
                  background: colors.white,
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <option>ALL</option>
                <option>HIGH</option>
                <option>MEDIUM</option>
                <option>LOW</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: colors.gray700 }}>
                TRAJECTORY
              </label>
              <select
                value={filterTrajectory}
                onChange={(e) => setFilterTrajectory(e.target.value as TrajectoryType | 'ALL')}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${colors.gray300}`,
                  borderRadius: '2px',
                  fontSize: '13px',
                  outline: 'none',
                  background: colors.white,
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <option>ALL</option>
                <option>WORSENING</option>
                <option>STABLE</option>
                <option>IMPROVING</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div style={{ background: colors.white, borderRadius: '2px', border: `1px solid ${colors.gray200}`, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${colors.gray200}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: colors.darkBlue }}>
              {filtered.length} Customers
            </h3>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead style={{ background: colors.gray100 }}>
                <tr>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Customer ID</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Risk Score</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Risk Level</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Trajectory</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Last Updated</th>
                  <th style={{ padding: '14px 24px', textAlign: 'left', fontWeight: '600', color: colors.gray700 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 50).map((customer, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${colors.gray200}` }}>
                    <td style={{ padding: '16px 24px', fontWeight: '600', color: colors.darkBlue, fontFamily: 'monospace' }}>
                      {customer.customer_id}
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '60px',
                          height: '6px',
                          background: colors.gray200,
                          borderRadius: '3px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${customer.risk_score * 100}%`,
                            height: '100%',
                            background: customer.risk_score > 0.7 ? colors.red : customer.risk_score > 0.4 ? colors.amber : colors.green
                          }} />
                        </div>
                        <span style={{ fontWeight: '600', fontSize: '13px' }}>
                          {(customer.risk_score * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <RiskBadge level={customer.risk_level} />
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{
                        color: customer.stress_trajectory === 'WORSENING' ? colors.red :
                               customer.stress_trajectory === 'IMPROVING' ? colors.green : colors.gray700,
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        {customer.stress_trajectory === 'WORSENING' && <TrendingUp size={14} />}
                        {customer.stress_trajectory === 'IMPROVING' && <TrendingDown size={14} />}
                        {customer.stress_trajectory}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px', color: colors.gray700 }}>
                      {new Date(customer.last_updated).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <Link
                        href={`/customers/${customer.customer_id}`}
                        style={{
                          padding: '6px 14px',
                          background: colors.primary,
                          color: colors.white,
                          border: 'none',
                          borderRadius: '2px',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          textDecoration: 'none'
                        }}
                      >
                        <Eye size={14} /> View
                      </Link>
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
