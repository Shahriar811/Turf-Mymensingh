import React from 'react';
import { useTurf } from '../../context/TurfContext';
import { getTodayDateString } from '../../data/seedData';
import { 
  DollarSign, 
  Calendar, 
  Clock, 
  PlusCircle, 
  Eye, 
  Lock 
} from 'lucide-react';

export const AdminDashboard = ({ onNavigateSubTab }) => {
  const { 
    bookings, 
    timeSlots, 
    getSlotStatus, 
    setActiveTicketBooking, 
    isFriday,
    turfInfo 
  } = useTurf();

  const todayStr = getTodayDateString(0);
  const isTodayFriday = isFriday(todayStr);

  const confirmedBookings = bookings.filter((b) => b.bookingStatus !== 'Cancelled');
  const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const todayBookings = confirmedBookings.filter((b) => b.date === todayStr);
  const todayRevenue = todayBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const fridayBookings = confirmedBookings.filter((b) => isFriday(b.date));
  const fridayRevenue = fridayBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* 4 Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem'
      }}>
        {/* Total Revenue */}
        <div className="card-panel" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
            Total Revenue
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.35rem 0' }}>
            {totalRevenue.toLocaleString()} BDT
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            From {confirmedBookings.length} sessions
          </span>
        </div>

        {/* Today's Matches */}
        <div className="card-panel" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
            Today's Schedule ({todayStr})
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', margin: '0.35rem 0' }}>
            {todayBookings.length} Matches
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            Today's Revenue: {todayRevenue.toLocaleString()} BDT
          </span>
        </div>

        {/* Friday Peak Revenue */}
        <div className="card-panel" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--friday-text)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
            Friday Peak Revenue
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--friday-accent)', margin: '0.35rem 0' }}>
            {fridayRevenue.toLocaleString()} BDT
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            {fridayBookings.length} Friday slots @ 3,000 Tk
          </span>
        </div>

        {/* Total Hours Played */}
        <div className="card-panel" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
            Total Hours Booked
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.35rem 0' }}>
            {confirmedBookings.length} Hours
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            1 Hour standard duration
          </span>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button onClick={() => onNavigateSubTab('slots')} className="btn btn-primary btn-sm">
          <PlusCircle size={14} /> New Walk-in / Phone Booking
        </button>
        <button onClick={() => onNavigateSubTab('pricing')} className="btn btn-secondary btn-sm">
          Adjust Pricing (2500 / 3000 Tk)
        </button>
        <button onClick={() => onNavigateSubTab('bookings')} className="btn btn-secondary btn-sm">
          View All Bookings
        </button>
      </div>

      {/* Today's Schedule Overview */}
      <div className="card-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', margin: 0 }}>
              Today's 1-Hour Slots Timeline ({todayStr})
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
              Real-time occupancy status
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-available">
              {timeSlots.length - todayBookings.length} Available
            </span>
            <span className="badge badge-booked">
              {todayBookings.length} Booked
            </span>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
          gap: '0.5rem'
        }}>
          {timeSlots.map((slot) => {
            const status = getSlotStatus(todayStr, slot.id);
            const isBooked = status.status === 'Booked';
            const isBlocked = status.status === 'Blocked';

            return (
              <div
                key={slot.id}
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: isBooked ? 'var(--status-booked-bg)' : isBlocked ? 'var(--status-blocked-bg)' : 'var(--bg-surface-subtle)',
                  border: isBooked ? '1px solid var(--status-booked-border)' : '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <strong style={{ fontSize: '0.82rem', color: isBooked ? 'var(--status-booked-text)' : 'var(--text-main)' }}>
                    {slot.label}
                  </strong>
                  {isBooked && (
                    <span className="badge badge-booked" style={{ fontSize: '0.65rem', padding: '0.1rem 0.35rem' }}>
                      Booked
                    </span>
                  )}
                </div>

                {isBooked ? (
                  <div style={{ fontSize: '0.75rem', color: 'var(--status-booked-text)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {status.teamName} ({status.customerName})
                  </div>
                ) : (
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Rate: {isTodayFriday ? turfInfo.fridayPrice : turfInfo.regularPrice} Tk
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Bookings List */}
      <div className="card-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', margin: 0 }}>
            Recent Bookings
          </h3>
          <button onClick={() => onNavigateSubTab('bookings')} className="btn btn-secondary btn-sm">
            View All →
          </button>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Team & Customer</th>
                <th>Date & Time</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 5).map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.bookingCode}</strong></td>
                  <td>
                    <div><strong>{b.teamName}</strong></div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.customerName} • {b.phone}</div>
                  </td>
                  <td>
                    <div>{b.date} {isFriday(b.date) && <span style={{ color: 'var(--friday-text)', fontWeight: 700 }}>★ Fri</span>}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.slotLabel}</div>
                  </td>
                  <td><strong>{b.totalAmount} Tk</strong></td>
                  <td>
                    <span className={b.bookingStatus === 'Confirmed' ? 'badge badge-available' : 'badge badge-booked'}>
                      {b.bookingStatus}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => setActiveTicketBooking(b)} className="btn btn-secondary btn-sm" style={{ padding: '0.25rem 0.5rem' }}>
                      <Eye size={12} /> Pass
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
