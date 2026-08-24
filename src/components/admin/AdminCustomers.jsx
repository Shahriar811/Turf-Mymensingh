import React from 'react';
import { useTurf } from '../../context/TurfContext';
import { Phone, Mail } from 'lucide-react';

export const AdminCustomers = () => {
  const { bookings } = useTurf();

  const playerMap = {};

  bookings.forEach((b) => {
    const key = b.phone || b.customerName;
    if (!playerMap[key]) {
      playerMap[key] = {
        name: b.customerName,
        team: b.teamName,
        phone: b.phone,
        email: b.email,
        totalBookings: 0,
        totalSpent: 0,
        lastBookingDate: b.date
      };
    }
    playerMap[key].totalBookings += 1;
    if (b.bookingStatus !== 'Cancelled') {
      playerMap[key].totalSpent += b.totalAmount || 0;
    }
  });

  const playersList = Object.values(playerMap);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: 0 }}>Registered Players & Captains</h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
          Customer directory and match spend history
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1rem'
      }}>
        {playersList.map((player, idx) => (
          <div key={idx} className="card-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', margin: 0 }}>{player.name}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{player.team}</div>
              </div>
              <span className="badge badge-available">
                {player.totalBookings} Session(s)
              </span>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.85rem' }}>
              <div>Phone: <a href={`tel:${player.phone}`} style={{ color: 'var(--text-main)', fontWeight: 600 }}>{player.phone}</a></div>
              <div>Last Match: {player.lastBookingDate}</div>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '0.65rem'
            }}>
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Total Spent:</span>
                <div style={{ fontWeight: 800, color: 'var(--text-main)' }}>{player.totalSpent.toLocaleString()} BDT</div>
              </div>

              <a href={`tel:${player.phone}`} className="btn btn-secondary btn-sm" style={{ padding: '0.25rem 0.5rem' }}>
                <Phone size={13} /> Call
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
