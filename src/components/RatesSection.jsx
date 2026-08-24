import React from 'react';
import { useTurf } from '../context/TurfContext';
import { Check, ArrowRight } from 'lucide-react';

export const RatesSection = ({ onBookClick }) => {
  const { turfInfo } = useTurf();

  return (
    <section id="rates-section" style={{
      padding: '3.5rem 0',
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)'
    }}>
      <div className="container-custom">
        <div className="section-header">
          <div className="section-tag">
            Transparent Rates
          </div>
          <h2 className="section-title">Session Pricing</h2>
          <p className="section-subtitle">
            1-hour sessions with FIFA-standard artificial grass, floodlights, and player amenities.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
          maxWidth: '840px',
          margin: '0 auto'
        }}>
          {/* Card 1: Saturday to Thursday */}
          <div className="card-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge badge-available" style={{ marginBottom: '0.6rem' }}>
                Standard Days
              </span>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                Saturday — Thursday
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Standard 1-hour match sessions throughout morning, day, and night.
              </p>

              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  {turfInfo.regularPrice}
                </span>{' '}
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  BDT / 1-Hour Session
                </span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--primary)" /> 120ft × 75ft Pitch Access
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--primary)" /> 1000W LED Floodlights
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--primary)" /> Locker Rooms & Washrooms
                </li>
              </ul>
            </div>

            <button onClick={onBookClick} className="btn btn-secondary" style={{ width: '100%' }}>
              Book Regular Slot
            </button>
          </div>

          {/* Card 2: Friday Special */}
          <div className="card-panel" style={{
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid var(--friday-border)',
            backgroundColor: 'var(--friday-subtle)'
          }}>
            <div>
              <span className="badge badge-friday" style={{ marginBottom: '0.6rem' }}>
                Weekend Peak
              </span>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--friday-text)', marginBottom: '0.35rem' }}>
                Friday Showdown
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--friday-text)', opacity: 0.85, marginBottom: '1.25rem' }}>
                High-demand weekend slots with on-field match coordinator.
              </p>

              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--friday-text)' }}>
                  {turfInfo.fridayPrice}
                </span>{' '}
                <span style={{ fontSize: '0.9rem', color: 'var(--friday-text)', fontWeight: 600 }}>
                  BDT / 1-Hour Session
                </span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--friday-text)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--friday-accent)" /> 120ft × 75ft Pitch Access
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--friday-accent)" /> 1000W LED Floodlights
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--friday-accent)" /> Priority Turf Grooming
                </li>
              </ul>
            </div>

            <button onClick={onBookClick} className="btn btn-primary" style={{ width: '100%', backgroundColor: 'var(--friday-accent)', borderColor: 'var(--friday-accent)' }}>
              Book Friday Slot
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
