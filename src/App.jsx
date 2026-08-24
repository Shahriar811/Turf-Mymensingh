import React, { useState } from 'react';
import { TurfProvider, useTurf } from './context/TurfContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { BookingSection } from './components/BookingSection';
import { RatesSection } from './components/RatesSection';
import { Facilities } from './components/Facilities';
import { LocationMap } from './components/LocationMap';
import { MyBookings } from './components/MyBookings';
import { AdminPortal } from './components/admin/AdminPortal';
import { BookingModal } from './components/BookingModal';
import { TicketModal } from './components/TicketModal';
import { AuthModal } from './components/AuthModal';
import { LoginPopModal } from './components/LoginPopModal';
import { NotificationToast } from './components/NotificationToast';
import { Footer } from './components/Footer';

const AppContent = () => {
  const [activeView, setActiveView] = useState('home');
  const { currentRole, switchRole } = useTurf();

  const handleScrollToBooking = () => {
    setActiveView('home');
    setTimeout(() => {
      const el = document.getElementById('booking-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar activeView={activeView} setActiveView={setActiveView} />

      {/* Main Content */}
      <main className="main-content">
        {activeView === 'admin' || currentRole === 'admin' ? (
          <AdminPortal onBackToPlayerView={() => {
            switchRole('user');
            setActiveView('home');
          }} />
        ) : (
          <>
            {activeView === 'my-bookings' && (
              <MyBookings onBookNewMatch={() => setActiveView('home')} />
            )}

            {activeView === 'rates' && (
              <RatesSection onBookClick={handleScrollToBooking} />
            )}

            {activeView === 'facilities' && (
              <Facilities />
            )}

            {activeView === 'location' && (
              <LocationMap />
            )}

            {activeView === 'home' && (
              <>
                <HeroBanner onBookClick={handleScrollToBooking} />
                <BookingSection />
                <RatesSection onBookClick={handleScrollToBooking} />
                <Facilities />
                <LocationMap />
              </>
            )}
          </>
        )}
      </main>

      {/* Modals & Alerts */}
      <BookingModal />
      <TicketModal />
      <AuthModal />
      <LoginPopModal />
      <NotificationToast />

      {/* Footer */}
      <Footer onNavigate={setActiveView} />
    </div>
  );
};

export default function App() {
  return (
    <TurfProvider>
      <AppContent />
    </TurfProvider>
  );
}
