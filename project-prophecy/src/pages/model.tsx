import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { modelPerformanceData, featureImportanceData } from '@/data/mockData';
import { colors } from '@/styles/theme';

export default function ModelPage() {
  return (
    <DashboardLayout>
      <div style={{ padding: '32px', maxWidth: '1600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
            Model Monitoring & Trust
          </h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>AI model performance and reliability metrics</p>
        </div>

        {/* Metric Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <div style={{ fontSize: '13px', color: colors.gray700, marginBottom: '8px', fontWeight: '600' }}>Model Accuracy (AUC)</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: colors.darkBlue, letterSpacing: '-1px' }}>0.87</div>
            <div style={{ fontSize: '12px', color: colors.green, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={12} /> +0.03 from last month
            </div>
          </div>

          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <div style={{ fontSize: '13px', color: colors.gray700, marginBottom: '8px', fontWeight: '600' }}>Last Retrain Date</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: colors.darkBlue, letterSpacing: '-1px' }}>Jun 15</div>
            <div style={{ fontSize: '12px', color: colors.gray700, marginTop: '8px' }}>2025</div>
          </div>

          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <div style={{ fontSize: '13px', color: colors.gray700, marginBottom: '8px', fontWeight: '600' }}>Data Drift Status</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: colors.green, letterSpacing: '-1px' }}>LOW</div>
            <div style={{ fontSize: '12px', color: colors.gray700, marginTop: '8px' }}>Within acceptable range</div>
          </div>

          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <div style={{ fontSize: '13px', color: colors.gray700, marginBottom: '8px', fontWeight: '600' }}>Prediction Latency</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: colors.darkBlue, letterSpacing: '-1px' }}>120ms</div>
            <div style={{ fontSize: '12px', color: colors.gray700, marginTop: '8px' }}>Average response time</div>
          </div>
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Model Performance Over Time */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Model Performance Over Time</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={modelPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <YAxis domain={[0.75, 0.9]} tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="auc" stroke={colors.primary} strokeWidth={2} name="AUC" />
                <Line type="monotone" dataKey="precision" stroke={colors.green} strokeWidth={2} name="Precision" />
                <Line type="monotone" dataKey="recall" stroke={colors.amber} strokeWidth={2} name="Recall" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Feature Importance Stability */}
          <div style={{ background: colors.white, padding: '24px', borderRadius: '2px', border: `1px solid ${colors.gray200}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: colors.darkBlue }}>Feature Importance Stability</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={featureImportanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={colors.gray200} />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <YAxis dataKey="feature" type="category" width={140} tick={{ fontSize: 12 }} stroke={colors.gray700} />
                <Tooltip />
                <Bar dataKey="importance" fill={colors.primary} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
