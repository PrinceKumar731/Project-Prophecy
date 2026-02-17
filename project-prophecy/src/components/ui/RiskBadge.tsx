import React from 'react';
import { colors } from '@/styles/theme';
import { RiskLevel } from '@/types';

interface RiskBadgeProps {
  level: RiskLevel;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level }) => {
  const config = {
    HIGH: { bg: `${colors.red}15`, color: colors.red, text: 'HIGH RISK' },
    MEDIUM: { bg: `${colors.amber}15`, color: colors.amber, text: 'MEDIUM' },
    LOW: { bg: `${colors.green}15`, color: colors.green, text: 'LOW RISK' }
  };
  const { bg, color, text } = config[level];
  
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 10px',
      background: bg,
      color: color,
      fontSize: '11px',
      fontWeight: '700',
      borderRadius: '2px',
      letterSpacing: '0.5px'
    }}>
      {text}
    </span>
  );
};
