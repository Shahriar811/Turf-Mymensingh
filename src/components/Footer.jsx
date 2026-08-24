import React from 'react';
import { useTurf } from '../context/TurfContext';
import turfLogo from '../assets/turf-logo.png';

export const Footer = ({ onNavigate }) => {
  const { turfInfo, switchRole } = useTurf();

  return (
    <footer style={{
      backgroundColor: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-color)',
      padding: '2.5rem 0 1.5rem 0',
      color: 'var(--text-muted)'
    }}>
      <div className="container-custom">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img 
                src={turfLogo} 
                alt="Turf Mymensingh" 
                style={{ 
                  width: '46px', 
                  height: '46px', 
                  borderRadius: '50%', 
                  objectFit: 'contain', 
                  backgroundColor: '#ffffff', 
                  border: '2px solid var(--border-color)',
                  boxShadow: 'var(--shadow-xs)',
                  padding: '2px'
                }} 
              />
              <span>Turf Mymensingh</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Motun Bazar, Mymensingh • 1-Hour Slot Booking
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.88rem' }}>
            <button onClick={() => onNavigate('home')} style={{ color: 'var(--text-muted)' }}>
              Book Slot
            </button>
            <button onClick={() => onNavigate('rates')} style={{ color: 'var(--text-muted)' }}>
              Rates
            </button>
            <button onClick={() => onNavigate('facilities')} style={{ color: 'var(--text-muted)' }}>
              Facilities
            </button>
            <button onClick={() => onNavigate('location')} style={{ color: 'var(--text-muted)' }}>
              Location
            </button>
            <button
              onClick={() => {
                switchRole('admin');
                onNavigate('admin');
              }}
              style={{ color: '#7c3aed', fontWeight: 600 }}
            >
              Admin Portal
            </button>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          fontSize: '0.82rem'
        }}>
          <div>
            © {new Date().getFullYear()} <strong>Turf Mymensingh</strong>. All rights reserved.
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-main)',
            fontWeight: 500
          }}>
            <span>Developed by: <strong>Md. Shahriar Hossain</strong></span>
            <span>•</span>
            <a 
              href="mailto:mdshahriarhossain08@gmail.com" 
              style={{ 
                color: 'var(--primary)', 
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: '3px'
              }}
            >
              mdshahriarhossain08@gmail.com
            </a>
          </div>

          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            Sat–Thu: 2,500 BDT/hr | Fri: 3,000 BDT/hr
          </div>
        </div>
      </div>
    </footer>
  );
};
