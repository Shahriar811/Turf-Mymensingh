import React from 'react';
import { useTurf } from '../context/TurfContext';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';

export const LocationMap = () => {
  const { turfInfo } = useTurf();

  return (
    <section id="location-section" style={{ padding: '3.5rem 0 4.5rem 0' }}>
      <div className="container-custom">
        <div className="section-header">
          <div className="section-tag">
            Arena Location
          </div>
          <h2 className="section-title">Location & Contact</h2>
          <p className="section-subtitle">
            Conveniently located at Motun Bazar, Mymensingh.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
          maxWidth: '840px',
          margin: '0 auto'
        }}>
          {/* Card 1: Contact Info */}
          <div className="card-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Turf Desk & Helpline
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
                  Address
                </span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{turfInfo.location}</span>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
                  Hotline & WhatsApp
                </span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>01620811108</span>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
                  Email
                </span>
                <a href="mailto:mdshahriarhossain08@gmail.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  mdshahriarhossain08@gmail.com
                </a>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
                  Operating Hours
                </span>
                <span style={{ color: 'var(--text-main)' }}>{turfInfo.operatingHours} (7 Days)</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <a href="tel:01620811108" className="btn btn-primary btn-sm">
                <Phone size={14} /> Call (01620811108)
              </a>
              <a 
                href="https://wa.me/8801620811108?text=Hello%20Turf%20Mymensingh,%20I%20want%20to%20book%20a%20slot"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>

          {/* Card 2: Direction Guide */}
          <div className="card-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                Directions & Parking
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                Located at Motun Bazar, Mymensingh. Dedicated bike and car parking available on premises for players and squads.
              </p>

              <div style={{
                background: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.65rem 0.85rem',
                fontSize: '0.8rem',
                color: 'var(--text-muted)'
              }}>
                GPS Coordinates: <strong>24.7471° N, 90.4203° E</strong>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/yXqqLxu3ZDpVLVSF7"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: '1rem' }}
            >
              <Navigation size={14} /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
