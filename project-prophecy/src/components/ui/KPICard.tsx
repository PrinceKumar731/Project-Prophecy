import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { colors } from '@/styles/theme';

interface KPICardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: 'up' | 'down';
  trendValue?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ icon: Icon, label, value, trend, trendValue }) => (
  <div style={{
    background: colors.white,
    padding: '24px',
    borderRadius: '2px',
    border: `1px solid ${colors.gray200}`,
    transition: 'all 0.2s'
  }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div style={{
        width: '44px',
        height: '44px',
        background: `${colors.primary}08`,
        borderRadius: '2px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Icon size={20} color={colors.primary} strokeWidth={2} />
      </div>
      {trend && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '12px',
          fontWeight: '600',
          color: trend === 'up' ? colors.red : colors.green
        }}>
          {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trendValue}
        </div>
      )}
    </div>
    <div style={{ fontSize: '28px', fontWeight: '700', color: colors.darkBlue, marginBottom: '6px', letterSpacing: '-0.5px' }}>
      {value}
    </div>
    <div style={{ fontSize: '13px', color: colors.gray700, fontWeight: '500' }}>{label}</div>
  </div>
);
