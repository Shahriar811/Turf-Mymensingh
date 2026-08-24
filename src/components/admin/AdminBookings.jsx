import React, { useState } from 'react';
import { useTurf } from '../../context/TurfContext';
import { 
  Search, 
  Calendar, 
  X, 
  Check, 
  Trash2, 
  Eye, 
  Download 
} from 'lucide-react';

export const AdminBookings = () => {
  const { 
    bookings, 
    updateBookingStatus, 
    cancelBooking, 
    deleteBooking, 
    setActiveTicketBooking, 
    isFriday 
  } = useTurf();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = 
      b.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.phone.includes(searchTerm) ||
      b.bookingCode.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || b.bookingStatus === statusFilter;
    const matchesDate = !dateFilter || b.date === dateFilter;

    return matchesSearch && matchesStatus && matchesDate;
  });

  const exportCSV = () => {
    const headers = ['BookingCode', 'Date', 'Slot', 'TeamName', 'CustomerName', 'Phone', 'Total', 'PaymentStatus', 'BookingStatus'];
    const rows = filteredBookings.map((b) => [
      b.bookingCode,
      b.date,
      `"${b.slotLabel}"`,
      `"${b.teamName}"`,
      `"${b.customerName}"`,
      `"${b.phone}"`,
      b.totalAmount,
      b.paymentStatus,
      b.bookingStatus
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `turf_mymensingh_bookings_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header & Export */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: 0 }}>All Match Bookings</h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
            Search, manage, and filter player reservations
          </p>
        </div>

        <button onClick={exportCSV} className="btn btn-secondary btn-sm">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Filter Bar */}
      <div className="card-panel" style={{ padding: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by team, captain, phone, or code..."
            className="form-input"
            style={{ paddingLeft: '2rem', fontSize: '0.85rem', padding: '0.45rem 0.65rem 0.45rem 2rem' }}
          />
        </div>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="form-input"
          style={{ width: 'auto', padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="form-select"
          style={{ width: 'auto', padding: '0.45rem 0.65rem', fontSize: '0.85rem' }}
        >
          <option value="ALL">All Statuses</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Bookings Table */}
      <div className="card-panel" style={{ padding: '0.5rem', overflow: 'hidden' }}>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Team & Captain</th>
                <th>Match Schedule</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No bookings found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => {
                  const isFri = isFriday(b.date);
                  const isCancelled = b.bookingStatus === 'Cancelled';

                  return (
                    <tr key={b.id} style={{ opacity: isCancelled ? 0.6 : 1 }}>
                      <td><strong>{b.bookingCode}</strong></td>

                      <td>
                        <div style={{ fontWeight: 700 }}>{b.teamName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {b.customerName} • <a href={`tel:${b.phone}`} style={{ color: 'var(--primary)' }}>{b.phone}</a>
                        </div>
                      </td>

                      <td>
                        <div>
                          <strong>{b.date}</strong> {isFri && <span style={{ color: 'var(--friday-text)', fontWeight: 700, fontSize: '0.75rem' }}>★ Fri</span>}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.slotLabel} (1 hr)</div>
                      </td>

                      <td>
                        <strong>{b.totalAmount} BDT</strong>
                      </td>

                      <td>
                        <button
                          onClick={() => {
                            const newPay = b.paymentStatus === 'Paid' ? 'Pending At Counter' : 'Paid';
                            updateBookingStatus(b.id, b.bookingStatus, newPay);
                          }}
                          className="badge"
                          style={{
                            cursor: 'pointer',
                            backgroundColor: b.paymentStatus === 'Paid' ? 'var(--primary-subtle)' : 'var(--friday-subtle)',
                            color: b.paymentStatus === 'Paid' ? 'var(--primary-text)' : 'var(--friday-text)',
                            border: b.paymentStatus === 'Paid' ? '1px solid var(--primary-border)' : '1px solid var(--friday-border)'
                          }}
                        >
                          {b.paymentStatus}
                        </button>
                      </td>

                      <td>
                        <span className={isCancelled ? 'badge badge-booked' : 'badge badge-available'}>
                          {b.bookingStatus}
                        </span>
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => setActiveTicketBooking(b)}
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '0.25rem 0.5rem' }}
                            title="View Pass"
                          >
                            <Eye size={13} />
                          </button>

                          {!isCancelled ? (
                            <button
                              onClick={() => {
                                if (window.confirm(`Cancel booking ${b.bookingCode}?`)) {
                                  cancelBooking(b.id, 'Admin Cancelled');
                                }
                              }}
                              className="btn btn-danger btn-sm"
                              style={{ padding: '0.25rem 0.5rem' }}
                              title="Cancel Match"
                            >
                              <X size={13} />
                            </button>
                          ) : (
                            <button
                              onClick={() => updateBookingStatus(b.id, 'Confirmed', b.paymentStatus)}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '0.25rem 0.5rem' }}
                              title="Restore"
                            >
                              <Check size={13} />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (window.confirm(`Permanently remove booking ${b.bookingCode}?`)) {
                                deleteBooking(b.id);
                              }
                            }}
                            className="btn btn-danger btn-sm"
                            style={{ padding: '0.25rem 0.5rem' }}
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
