import React, { useState } from 'react';
import { useTurf } from '../context/TurfContext';
import turfLogo from '../assets/turf-logo.png';
import { 
  ShieldCheck, 
  User, 
  Calendar, 
  Ticket, 
  MapPin, 
  Info, 
  LogIn, 
  LogOut, 
  Menu, 
  X 
} from 'lucide-react';

export const Navbar = ({ activeView, setActiveView }) => {
  const { 
    currentUser, 
    currentRole, 
    switchRole, 
    setIsAuthModalOpen, 
    logout, 
    bookings 
  } = useTurf();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const myBookingsCount = currentUser
    ? bookings.filter(
        (b) => (b.email === currentUser.email || b.phone === currentUser.phone) && b.bookingStatus !== 'Cancelled'
      ).length
    : 0;

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header style={{
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 900
    }}>
      <div className="container-custom" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '74px'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.85rem', 
            cursor: 'pointer',
            transition: 'transform 0.15s ease'
          }}
          className="brand-logo-hover"
        >
          <img 
            src={turfLogo} 
            alt="Turf Mymensingh Logo" 
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              objectFit: 'contain',
              backgroundColor: '#ffffff',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              border: '2px solid var(--border-color)',
              padding: '2px',
              flexShrink: 0
            }} 
          />
          <div>
            <div style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--text-main)',
              letterSpacing: '-0.025em',
              lineHeight: 1.15
            }}>
              Turf Mymensingh
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Football Arena Booking
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav style={{
          display: 'none',
          gap: '1.25rem',
          alignItems: 'center'
        }} className="desktop-nav">
          <button 
            onClick={() => handleNavClick('home')}
            style={{
              color: activeView === 'home' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeView === 'home' ? 700 : 500,
              fontSize: '0.9rem'
            }}
          >
            Book Slot
          </button>

          <button 
            onClick={() => handleNavClick('rates')}
            style={{
              color: activeView === 'rates' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeView === 'rates' ? 700 : 500,
              fontSize: '0.9rem'
            }}
          >
            Rates
          </button>

          <button 
            onClick={() => handleNavClick('facilities')}
            style={{
              color: activeView === 'facilities' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeView === 'facilities' ? 700 : 500,
              fontSize: '0.9rem'
            }}
          >
            Facilities
          </button>

          <button 
            onClick={() => handleNavClick('location')}
            style={{
              color: activeView === 'location' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeView === 'location' ? 700 : 500,
              fontSize: '0.9rem'
            }}
          >
            Location
          </button>

          {currentUser && currentRole === 'user' && (
            <button 
              onClick={() => handleNavClick('my-bookings')}
              style={{
                color: activeView === 'my-bookings' ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: activeView === 'my-bookings' ? 700 : 500,
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              My Bookings
              {myBookingsCount > 0 && (
                <span style={{
                  background: 'var(--primary-subtle)',
                  color: 'var(--primary-text)',
                  border: '1px solid var(--primary-border)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  borderRadius: '999px',
                  padding: '1px 6px'
                }}>
                  {myBookingsCount}
                </span>
              )}
            </button>
          )}
        </nav>

        {/* Right Section: Role Switcher & User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {/* Minimal Role Switcher */}
          <div style={{
            display: 'inline-flex',
            background: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '2px'
          }}>
            <button
              onClick={() => {
                switchRole('user');
                if (activeView.startsWith('admin')) setActiveView('home');
              }}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: '6px',
                background: currentRole === 'user' ? 'var(--bg-surface)' : 'transparent',
                color: currentRole === 'user' ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: currentRole === 'user' ? 'var(--shadow-xs)' : 'none'
              }}
            >
              Player
            </button>
            <button
              onClick={() => {
                switchRole('admin');
                setActiveView('admin');
              }}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: '6px',
                background: currentRole === 'admin' ? 'var(--bg-surface)' : 'transparent',
                color: currentRole === 'admin' ? '#7c3aed' : 'var(--text-muted)',
                boxShadow: currentRole === 'admin' ? 'var(--shadow-xs)' : 'none'
              }}
            >
              Admin
            </button>
          </div>

          {/* User Sign In / Profile */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div 
                onClick={() => setIsAuthModalOpen(true)}
                style={{
                  background: 'var(--bg-surface-subtle)',
                  border: '1px solid var(--border-color)',
                  padding: '0.35rem 0.65rem',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <User size={14} color="var(--primary)" />
                <span>{currentUser.name.split(' ')[0]}</span>
              </div>
              <button
                onClick={logout}
                title="Log Out"
                className="btn btn-secondary btn-sm"
                style={{ padding: '0.35rem' }}
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="btn btn-primary btn-sm"
            >
              <LogIn size={14} /> Sign In
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              padding: '0.4rem',
              color: 'var(--text-main)',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-surface)'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          <button onClick={() => handleNavClick('home')} style={{ textAlign: 'left', padding: '0.4rem', fontWeight: 600 }}>
            Book 1-Hour Slot
          </button>
          <button onClick={() => handleNavClick('rates')} style={{ textAlign: 'left', padding: '0.4rem', fontWeight: 600 }}>
            Pricing (2,500 Tk / 3,000 Tk)
          </button>
          <button onClick={() => handleNavClick('facilities')} style={{ textAlign: 'left', padding: '0.4rem', fontWeight: 600 }}>
            Turf Facilities
          </button>
          <button onClick={() => handleNavClick('location')} style={{ textAlign: 'left', padding: '0.4rem', fontWeight: 600 }}>
            Location & Contact
          </button>
          <button onClick={() => handleNavClick('my-bookings')} style={{ textAlign: 'left', padding: '0.4rem', fontWeight: 600 }}>
            My Bookings ({myBookingsCount})
          </button>
          {currentRole === 'admin' && (
            <button onClick={() => handleNavClick('admin')} style={{ textAlign: 'left', padding: '0.4rem', color: '#7c3aed', fontWeight: 700 }}>
              Admin Management Portal
            </button>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};
