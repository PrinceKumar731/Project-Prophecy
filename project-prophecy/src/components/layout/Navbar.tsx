import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Bell, User } from 'lucide-react';
import { colors, fonts } from '@/styles/theme';

export const Navbar: React.FC = () => {
  const router = useRouter();
  
  const navItems = [
    { path: '/overview', label: 'Overview' },
    { path: '/customers', label: 'Customers' },
    { path: '/alerts', label: 'Alerts' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/model', label: 'Model' }
  ];

  return (
    <div style={{
      background: colors.darkBlue,
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      fontFamily: fonts.primary
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <Link href="/overview" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: colors.primary,
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: '700',
            color: colors.white,
            letterSpacing: '-0.5px'
          }}>PP</div>
          <span style={{ color: colors.white, fontSize: '16px', fontWeight: '600', letterSpacing: '-0.3px' }}>
            Project Prophecy
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '4px' }}>
          {navItems.map(item => (
            <Link
              key={item.path}
              href={item.path}
              style={{
                padding: '8px 16px',
                color: router.pathname.startsWith(item.path) ? colors.white : 'rgba(255,255,255,0.7)',
                fontSize: '14px',
                fontWeight: '500',
                textDecoration: 'none',
                borderRadius: '2px',
                background: router.pathname.startsWith(item.path) ? 'rgba(255,255,255,0.1)' : 'transparent',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!router.pathname.startsWith(item.path)) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.color = colors.white;
                }
              }}
              onMouseLeave={(e) => {
                if (!router.pathname.startsWith(item.path)) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button style={{
          background: 'none',
          border: 'none',
          color: colors.white,
          cursor: 'pointer',
          position: 'relative',
          padding: '8px'
        }}>
          <Bell size={20} />
          <span style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '8px',
            height: '8px',
            background: colors.red,
            borderRadius: '50%'
          }} />
        </button>

        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: colors.primary,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={16} color={colors.white} />
          </div>
          <div>
            <div style={{ color: colors.white, fontSize: '13px', fontWeight: '600' }}>Risk Analyst</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>analyst@bank.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};
