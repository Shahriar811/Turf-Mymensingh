import React from 'react';
import { TURF_FACILITIES, TURF_RULES } from '../data/seedData';
import { CheckCircle2 } from 'lucide-react';

export const Facilities = () => {
  return (
    <section id="facilities-section" style={{ padding: '3.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container-custom">
        <div className="section-header">
          <div className="section-tag">
            Arena Amenities
          </div>
          <h2 className="section-title">Turf Facilities & Specifications</h2>
          <p className="section-subtitle">
            Engineered for optimum safety, ball roll, and comfort in Mymensingh.
          </p>
        </div>

        {/* Facilities Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          {TURF_FACILITIES.map((facility, index) => (
            <div key={index} className="card-panel" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                {facility.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        {/* Rules Box */}
        <div className="card-panel" style={{ padding: '1.5rem', maxWidth: '780px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '0.85rem' }}>
            Arena Guidelines & Footwear Rules
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {TURF_RULES.map((rule, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
