import React from 'react';
import { useTurf } from '../context/TurfContext';
import { 
  Ticket, 
  Calendar, 
  Clock, 
  Eye, 
  Trash2, 
  ArrowRight 
} from 'lucide-react';

export const MyBookings = ({ onBookNewMatch }) => {
  const { 
    bookings, 
    currentUser, 
    setActiveTicketBooking, 
    cancelBooking 
  } = useTurf();

  const userBookings = currentUser
    ? bookings.filter((b) => b.email === currentUser.email || b.phone === currentUser.phone || b.customerName === currentUser.name)
    : bookings.slice(0, 4);

  return (
    <section style={{ padding: '3rem 0 5rem 0' }}>
      <div className="container-custom">
        <div className="section-header">
          <div className="section-tag">
            Player Match History
          </div>
          <h2 className="section-title">My Booked Sessions</h2>
          <p className="section-subtitle">
            View your upcoming match schedule, download digital passes, or cancel bookings.
          </p>
        </div>

        {userBookings.length === 0 ? (
          <div className="card-panel" style={{
            padding: '3rem 1.5rem',
            textAlign: 'center',
            maxWidth: '480px',
            margin: '0 auto'
          }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>No Bookings Found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
              You don't have any booked turf sessions yet. Pick a time slot to hit the pitch!
            </p>
            <button onClick={onBookNewMatch} className="btn btn-primary btn-sm">
              Book a Match Slot
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1rem'
          }}>
            {userBookings.map((booking) => {
              const isCancelled = booking.bookingStatus === 'Cancelled';

              return (
                <div 
                  key={booking.id}
                  className="card-panel"
                  style={{
                    padding: '1.25rem',
                    opacity: isCancelled ? 0.6 : 1
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.65rem'
                  }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Ref: {booking.bookingCode}
                    </span>

                    <span className={isCancelled ? 'badge badge-booked' : 'badge badge-available'}>
                      {booking.bookingStatus} • {booking.paymentStatus}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                    {booking.teamName}
                  </h3>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.3rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} color="var(--primary)" />
                      <strong style={{ color: 'var(--text-main)' }}>{booking.date}</strong>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} color="var(--primary)" />
                      <span>{booking.slotLabel} (1 hr)</span>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '0.75rem'
                  }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {booking.totalAmount} BDT
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      {!isCancelled && (
                        <button
                          onClick={() => setActiveTicketBooking(booking)}
                          className="btn btn-secondary btn-sm"
                        >
                          <Eye size={13} /> View Pass
                        </button>
                      )}

                      {!isCancelled && (
                        <button
                          onClick={() => {
                            if (window.confirm('Cancel this booking? The slot will become available again.')) {
                              cancelBooking(booking.id, 'User Cancellation');
                            }
                          }}
                          className="btn btn-danger btn-sm"
                          title="Cancel Booking"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
