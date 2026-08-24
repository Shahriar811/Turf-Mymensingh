import React, { useEffect } from 'react';
import { useTurf } from '../context/TurfContext';
import turfLogo from '../assets/turf-logo.png';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const LoginPopModal = () => {
  const { loginPopState, closeLoginPop } = useTurf();

  useEffect(() => {
    if (loginPopState?.isOpen) {
      const timer = setTimeout(() => {
        closeLoginPop();
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [loginPopState?.isOpen, closeLoginPop]);

  if (!loginPopState?.isOpen) return null;

  return (
    <div 
      className="modal-overlay" 
      onClick={closeLoginPop}
      style={{
        zIndex: 2500,
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer'
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          textAlign: 'center',
          maxWidth: '380px',
          width: '90%',
          animation: 'logoHeroPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both',
          position: 'relative'
        }}
      >
        {/* Glow behind logo */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '240px',
          height: '240px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, rgba(5, 150, 105, 0.1) 50%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        {/* Circular Logo */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'inline-block',
          marginBottom: '1.25rem'
        }}>
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            padding: '8px',
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 0 4px rgba(16, 185, 129, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            margin: '0 auto'
          }}>
            <img 
              src={turfLogo} 
              alt="Turf Mymensingh" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                borderRadius: '50%'
              }}
            />
          </div>
        </div>

        {/* Welcome Details Card */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            backgroundColor: loginPopState.role === 'admin' ? 'rgba(124, 58, 237, 0.1)' : 'var(--primary-subtle)',
            color: loginPopState.role === 'admin' ? '#7c3aed' : 'var(--primary-text)',
            border: loginPopState.role === 'admin' ? '1px solid #ddd6fe' : '1px solid var(--primary-border)',
            padding: '0.2rem 0.65rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            marginBottom: '0.6rem'
          }}>
            <CheckCircle2 size={13} />
            {loginPopState.role === 'admin' ? 'Admin Access Authorized' : 'Player Signed In'}
          </div>

          <h2 style={{
            fontSize: '1.35rem',
            fontWeight: 800,
            color: 'var(--text-main)',
            marginBottom: '0.25rem'
          }}>
            Welcome to Turf Mymensingh!
          </h2>

          <p style={{
            fontSize: '0.92rem',
            color: 'var(--text-muted)',
            fontWeight: 600
          }}>
            {loginPopState.userName || 'Ready for Kickoff'}
          </p>

          {/* Clean Dismiss Button */}
          <button
            onClick={closeLoginPop}
            className="btn btn-primary btn-sm"
            style={{
              marginTop: '1rem',
              width: '100%',
              backgroundColor: loginPopState.role === 'admin' ? '#7c3aed' : 'var(--primary)',
              borderColor: loginPopState.role === 'admin' ? '#7c3aed' : 'var(--primary)'
            }}
          >
            Enter Arena ⚽
          </button>
        </div>
      </div>
    </div>
  );
};
