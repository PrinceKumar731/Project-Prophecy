import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { geographyData, productData, trendData, interventionData } from '@/data/mockData';
import { colors } from '@/styles/theme';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
            Portfolio Analytics
          </h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>Management-level insights and trends</p>
        </div>

        {/* Risk by Geography */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}`, marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Risk Distribution by Geography</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={geographyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
              <XAxis dataKey="region" tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <Tooltip />
              <Legend />
              <Bar dataKey="highRisk" fill={colors.red} name="High Risk" radius={[4, 4, 0, 0]} />
              <Bar dataKey="mediumRisk" fill={colors.amber} name="Medium Risk" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lowRisk" fill={colors.green} name="Low Risk" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          {/* Risk by Product */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Risk by Product Type</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={productData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis type="number" domain={[0, 1]} tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <YAxis dataKey="product" type="category" width={120} tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <Tooltip />
                <Bar dataKey="risk" fill={colors.primary} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Stress Trend */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Monthly Stress Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="highRisk" stroke={colors.red} strokeWidth={2} name="High Risk" />
                <Line type="monotone" dataKey="mediumRisk" stroke={colors.amber} strokeWidth={2} name="Medium Risk" />
                <Line type="monotone" dataKey="lowRisk" stroke={colors.green} strokeWidth={2} name="Low Risk" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Intervention Effectiveness */}
        <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Intervention Effectiveness Over Time</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={interventionData}>
              <defs>
                <linearGradient id="successGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.green} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={colors.green} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <YAxis tick={{ fontSize: 12 }} stroke={colors.gray700} />
              <Tooltip />
              <Area type="monotone" dataKey="success" stroke={colors.green} strokeWidth={2} fillOpacity={1} fill="url(#successGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
