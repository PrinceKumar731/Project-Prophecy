import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { colors, fonts } from '@/styles/theme';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Risk Analyst');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/overview');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${colors.darkBlue} 0%, #1a3a52 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: fonts.primary
    }}>
      <div style={{
        background: colors.white,
        padding: '60px 50px',
        borderRadius: '2px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '440px',
        border: `1px solid ${colors.gray200}`
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: colors.primary,
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            fontSize: '28px',
            fontWeight: '700',
            color: colors.white,
            letterSpacing: '-1px'
          }}>PP</div>
          <h1 style={{
            fontSize: '24px',
            fontWeight: '600',
            color: colors.darkBlue,
            marginBottom: '8px',
            letterSpacing: '-0.5px'
          }}>Project Prophecy</h1>
          <p style={{ fontSize: '14px', color: colors.gray700 }}>Financial Stress Early Warning System</p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: colors.gray900 }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="analyst@bank.com"
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1px solid ${colors.gray300}`,
                borderRadius: '2px',
                fontSize: '14px',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box',
                fontFamily: fonts.primary
              }}
              onFocus={(e) => e.target.style.borderColor = colors.primary}
              onBlur={(e) => e.target.style.borderColor = colors.gray300}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: colors.gray900 }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1px solid ${colors.gray300}`,
                borderRadius: '2px',
                fontSize: '14px',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box',
                fontFamily: fonts.primary
              }}
              onFocus={(e) => e.target.style.borderColor = colors.primary}
              onBlur={(e) => e.target.style.borderColor = colors.gray300}
            />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: colors.gray900 }}>
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1px solid ${colors.gray300}`,
                borderRadius: '2px',
                fontSize: '14px',
                outline: 'none',
                background: colors.white,
                cursor: 'pointer',
                boxSizing: 'border-box',
                fontFamily: fonts.primary
              }}
            >
              <option>Risk Analyst</option>
              <option>Admin</option>
              <option>Collections Team</option>
              <option>Operations</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: colors.primary,
              color: colors.white,
              border: 'none',
              borderRadius: '2px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
              letterSpacing: '0.3px',
              fontFamily: fonts.primary
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#1a42b8'}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.primary}
          >
            Sign In
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <a href="#" style={{ fontSize: '13px', color: colors.primary, textDecoration: 'none' }}>
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
}
