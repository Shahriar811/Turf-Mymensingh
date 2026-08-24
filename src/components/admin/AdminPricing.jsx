import React, { useState } from 'react';
import { useTurf } from '../../context/TurfContext';

export const AdminPricing = () => {
  const { turfInfo, updatePricing, updateTurfInfo } = useTurf();

  const [regularPrice, setRegularPrice] = useState(turfInfo.regularPrice);
  const [fridayPrice, setFridayPrice] = useState(turfInfo.fridayPrice);
  const [turfName, setTurfName] = useState(turfInfo.name);
  const [phone, setPhone] = useState(turfInfo.phone);
  const [location, setLocation] = useState(turfInfo.location);
  const [operatingHours, setOperatingHours] = useState(turfInfo.operatingHours);

  const handleSavePricing = (e) => {
    e.preventDefault();
    updatePricing(regularPrice, fridayPrice);
  };

  const handleSaveInfo = (e) => {
    e.preventDefault();
    updateTurfInfo({
      name: turfName,
      phone,
      location,
      operatingHours
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: 0 }}>Pricing & Arena Settings</h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
          Update session prices and contact info
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.25rem'
      }}>
        {/* Pricing */}
        <div className="card-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
            Session Hourly Rates
          </h3>

          <form onSubmit={handleSavePricing}>
            <div className="form-group">
              <label className="form-label">Saturday — Thursday (Regular Rate)</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  required
                  min="500"
                  step="50"
                  value={regularPrice}
                  onChange={(e) => setRegularPrice(e.target.value)}
                  className="form-input"
                  style={{ paddingRight: '4.5rem', fontWeight: 700 }}
                />
                <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  BDT / hr
                </span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ color: 'var(--friday-text)' }}>Friday Special Peak Rate</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  required
                  min="500"
                  step="50"
                  value={fridayPrice}
                  onChange={(e) => setFridayPrice(e.target.value)}
                  className="form-input"
                  style={{ paddingRight: '4.5rem', fontWeight: 700, borderColor: 'var(--friday-border)' }}
                />
                <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--friday-text)', fontSize: '0.8rem' }}>
                  BDT / hr
                </span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '0.5rem' }}>
              Save Hourly Rates
            </button>
          </form>
        </div>

        {/* Arena Info */}
        <div className="card-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
            Arena Information
          </h3>

          <form onSubmit={handleSaveInfo}>
            <div className="form-group">
              <label className="form-label">Arena Name</label>
              <input
                type="text"
                required
                value={turfName}
                onChange={(e) => setTurfName(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Hotline Phone</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location Address</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="form-input"
              />
            </div>

            <button type="submit" className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: '0.5rem' }}>
              Save Arena Information
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
