import React from 'react';
import { useTurf } from '../context/TurfContext';
import { Calendar, ArrowDown } from 'lucide-react';

export const HeroBanner = ({ onBookClick }) => {
  const { turfInfo } = useTurf();

  return (
    <section style={{
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      padding: '3rem 0 2.5rem 0'
    }}>
      <div className="container-custom">
        <div className="animate-fade-in" style={{
          maxWidth: '720px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          {/* Tag */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'var(--primary-subtle)',
            color: 'var(--primary-text)',
            border: '1px solid var(--primary-border)',
            padding: '0.3rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem',
            fontWeight: 700,
            marginBottom: '1rem',
            boxShadow: 'var(--shadow-xs)'
          }}>
            <span className="live-indicator"></span> Online Slot Booking • Mymensingh
          </div>

          {/* Heading */}
          <h1 style={{
            fontSize: 'clamp(2rem, 4.5vw, 2.75rem)',
            fontWeight: 800,
            color: 'var(--text-main)',
            lineHeight: 1.2,
            marginBottom: '1.75rem',
            letterSpacing: '-0.03em'
          }}>
            Book Football Turf in Mymensingh
          </h1>

          {/* Clean Pricing Overview Strip */}
          <div style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            background: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '2rem'
          }}>
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>
                Saturday — Thursday
              </span>
              <strong style={{ fontSize: '1.15rem', color: 'var(--text-main)' }}>
                {turfInfo.regularPrice} BDT <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ 1 hour</span>
              </strong>
            </div>

            <div style={{ width: '1px', height: '28px', backgroundColor: 'var(--border-color)' }}></div>

            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--friday-text)', fontWeight: 700, display: 'block', textTransform: 'uppercase' }}>
                Friday Special
              </span>
              <strong style={{ fontSize: '1.15rem', color: 'var(--friday-accent)' }}>
                {turfInfo.fridayPrice} BDT <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ 1 hour</span>
              </strong>
            </div>
          </div>

          {/* Action CTA */}
          <div>
            <button
              onClick={onBookClick}
              className="btn btn-primary btn-lg"
            >
              <Calendar size={18} /> Select Date & Book Slot
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
