import React, { useState } from 'react';
import { useTurf } from '../context/TurfContext';
import { X, User, ShieldCheck, LogIn } from 'lucide-react';

export const AuthModal = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    loginAsUser, 
    loginAsAdmin, 
    currentRole 
  } = useTurf();

  const [activeTab, setActiveTab] = useState(currentRole === 'admin' ? 'admin' : 'user');
  const [userName, setUserName] = useState('Sakib Al Hasan');
  const [userTeam, setUserTeam] = useState('Mymensingh Pioneers');
  const [userPhone, setUserPhone] = useState('+880 1715-998877');
  const [userEmail, setUserEmail] = useState('player@gmail.com');

  const [adminEmail, setAdminEmail] = useState('admin@turfmymensingh.com');
  const [adminPassword, setAdminPassword] = useState('admin123');

  if (!isAuthModalOpen) return null;

  const handleUserAuth = (e) => {
    e.preventDefault();
    loginAsUser({
      name: userName,
      teamName: userTeam,
      phone: userPhone,
      email: userEmail
    });
    setIsAuthModalOpen(false);
  };

  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123' || adminEmail.includes('admin')) {
      loginAsAdmin({
        email: adminEmail,
        name: 'Turf Manager'
      });
      setIsAuthModalOpen(false);
    } else {
      alert('Use password: admin123');
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '420px', padding: '1.5rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0 }}>
            Sign In / Switch Role
          </h3>
          <button 
            onClick={() => setIsAuthModalOpen(false)}
            style={{ padding: '0.25rem', color: 'var(--text-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.25rem',
          backgroundColor: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '2px',
          marginBottom: '1.25rem'
        }}>
          <button
            type="button"
            onClick={() => setActiveTab('user')}
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '0.85rem',
              backgroundColor: activeTab === 'user' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'user' ? 'var(--primary)' : 'var(--text-muted)',
              boxShadow: activeTab === 'user' ? 'var(--shadow-xs)' : 'none'
            }}
          >
            Player
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            style={{
              padding: '0.5rem',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '0.85rem',
              backgroundColor: activeTab === 'admin' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'admin' ? '#7c3aed' : 'var(--text-muted)',
              boxShadow: activeTab === 'admin' ? 'var(--shadow-xs)' : 'none'
            }}
          >
            Admin
          </button>
        </div>

        {activeTab === 'user' ? (
          <form onSubmit={handleUserAuth}>
            <div className="form-group">
              <label className="form-label">Player Name</label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Team Name</label>
              <input
                type="text"
                value={userTeam}
                onChange={(e) => setUserTeam(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="form-input"
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
              Sign In as Player
            </button>
          </form>
        ) : (
          <form onSubmit={handleAdminAuth}>
            <div style={{
              background: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-color)',
              padding: '0.65rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              marginBottom: '1rem'
            }}>
              Demo Credentials: <strong>admin@turfmymensingh.com</strong> / <strong>admin123</strong>
            </div>

            <div className="form-group">
              <label className="form-label">Admin Email</label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="form-input"
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', backgroundColor: '#7c3aed', borderColor: '#7c3aed' }}>
              Sign In as Admin
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
