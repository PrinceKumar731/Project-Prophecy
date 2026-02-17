import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Activity, Users, Bell, BarChart, Shield, Upload } from 'lucide-react';
import { colors, fonts } from '@/styles/theme';

export const Sidebar: React.FC = () => {
  const router = useRouter();
  
  const navItems = [
    { path: '/overview', label: 'Dashboard', icon: Activity },
    { path: '/customers', label: 'Customer Risk', icon: Users },
    { path: '/alerts', label: 'Interventions', icon: Bell },
    { path: '/analytics', label: 'Portfolio Analytics', icon: BarChart },
    { path: '/model', label: 'Model Monitoring', icon: Shield }
  ];

  return (
    <div style={{
      width: '240px',
      background: colors.white,
      borderRight: `1px solid ${colors.gray200}`,
      minHeight: 'calc(100vh - 60px)',
      fontFamily: fonts.primary
    }}>
      <div style={{ padding: '24px 0' }}>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = router.pathname.startsWith(item.path);
          
          return (
            <Link
              key={item.path}
              href={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 24px',
                background: isActive ? `${colors.primary}10` : 'transparent',
                border: 'none',
                borderLeft: isActive ? `3px solid ${colors.primary}` : '3px solid transparent',
                color: isActive ? colors.primary : colors.gray700,
                fontSize: '14px',
                fontWeight: isActive ? '600' : '500',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = colors.gray100;
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
