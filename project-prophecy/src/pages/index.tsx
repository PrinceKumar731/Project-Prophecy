import React from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Bell } from 'lucide-react';
import { colors, fonts } from '@/styles/theme';

export default function LandingPage() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Early Risk Detection',
      description: 'AI-powered predictive models identify financial stress before delinquency occurs'
    },
    {
      icon: Shield,
      title: 'Explainable AI',
      description: 'Full transparency into model decisions with detailed risk driver analysis'
    },
    {
      icon: Bell,
      title: 'Proactive Interventions',
      description: 'Automated alerts and recommended actions to prevent customer defaults'
    }
  ];

  return (
    <div style={{ fontFamily: fonts.primary, minHeight: '100vh' }}>
      {/* Hero Section */}
      <div style={{
        background: `linear-gradient(135deg, ${colors.darkBlue} 0%, #1a3a52 100%)`,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.05,
          backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.2) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255, 255, 255, 0.2) 2%, transparent 0%)',
          backgroundSize: '100px 100px'
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', textAlign: 'center' }}>
          {/* Logo */}
          <div style={{
            width: '80px',
            height: '80px',
            background: colors.primary,
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            fontWeight: '700',
            color: colors.white,
            margin: '0 auto 32px',
            letterSpacing: '-1px',
            boxShadow: '0 10px 40px rgba(31, 79, 216, 0.3)'
          }}>PP</div>

          <h1 style={{
            fontSize: '56px',
            fontWeight: '700',
            color: colors.white,
            marginBottom: '24px',
            letterSpacing: '-1.5px',
            lineHeight: '1.1'
          }}>
            Project Prophecy
          </h1>

          <p style={{
            fontSize: '24px',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '48px',
            fontWeight: '400',
            lineHeight: '1.5'
          }}>
            Predicting financial stress before delinquency occurs
          </p>

          <Link
            href="/login"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '18px 36px',
              background: colors.primary,
              color: colors.white,
              fontSize: '16px',
              fontWeight: '600',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'all 0.3s',
              boxShadow: '0 4px 20px rgba(31, 79, 216, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 30px rgba(31, 79, 216, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(31, 79, 216, 0.4)';
            }}
          >
            Login to Dashboard
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div style={{
        background: colors.white,
        padding: '120px 24px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div style={{ maxWidth: '1200px', width: '100%' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: '700',
            color: colors.darkBlue,
            textAlign: 'center',
            marginBottom: '64px',
            letterSpacing: '-1px'
          }}>
            Enterprise Risk Management Reimagined
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px'
          }}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  style={{
                    padding: '40px',
                    background: colors.white,
                    border: `1px solid ${colors.gray200}`,
                    borderRadius: '2px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    background: `${colors.primary}10`,
                    borderRadius: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px'
                  }}>
                    <Icon size={28} color={colors.primary} strokeWidth={2} />
                  </div>
                  <h3 style={{
                    fontSize: '22px',
                    fontWeight: '600',
                    color: colors.darkBlue,
                    marginBottom: '12px'
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: '15px',
                    color: colors.gray700,
                    lineHeight: '1.6'
                  }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: colors.darkBlue,
        padding: '40px 24px',
        textAlign: 'center'
      }}>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
          © 2025 Project Prophecy. Enterprise Banking Risk Management Platform.
        </p>
      </div>
    </div>
  );
}
