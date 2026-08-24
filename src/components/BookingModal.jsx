import React, { useState } from 'react';
import { useTurf } from '../context/TurfContext';
import { 
  X, 
  Calendar, 
  Clock, 
  CreditCard, 
  CheckCircle2 
} from 'lucide-react';

export const BookingModal = () => {
  const { 
    isBookingModalOpen, 
    setIsBookingModalOpen, 
    selectedDate, 
    selectedSlotIds, 
    timeSlots, 
    getSessionPriceForDate, 
    isFriday, 
    currentUser, 
    createBooking, 
    currentRole 
  } = useTurf();

  const [customerName, setCustomerName] = useState(currentUser?.name || 'Tanvir Ahmed');
  const [teamName, setTeamName] = useState(currentUser?.teamName || 'Mymensingh XI');
  const [phone, setPhone] = useState(currentUser?.phone || '+880 1712-889900');
  const [email, setEmail] = useState(currentUser?.email || 'player@gmail.com');
  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [txId, setTxId] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isBookingModalOpen) return null;

  const isSelectedDateFriday = isFriday(selectedDate);
  const sessionPrice = getSessionPriceForDate(selectedDate);
  const totalAmount = selectedSlotIds.length * sessionPrice;
  const selectedSlotsInfo = selectedSlotIds.map((id) => timeSlots.find((s) => s.id === id)).filter(Boolean);

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    if (!customerName.trim() || !phone.trim()) {
      alert('Please fill Captain Name and Phone number.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const result = createBooking({
        date: selectedDate,
        slotIds: selectedSlotIds,
        customerName,
        teamName,
        phone,
        email,
        paymentMethod,
        txId: txId || (paymentMethod === 'Cash' ? 'COUNTER-CASH' : `TX${Math.floor(100000 + Math.random() * 900000)}`),
        selectedAddOns: [],
        notes,
        bookedByRole: currentRole
      });

      setIsSubmitting(false);
      if (result.success) {
        setIsBookingModalOpen(false);
      }
    }, 250);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsBookingModalOpen(false)}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()} 
        style={{ padding: '1.75rem' }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '0.85rem'
        }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>
              Confirm Booking
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
              Turf Mymensingh • 1-Hour Match Session
            </p>
          </div>

          <button 
            onClick={() => setIsBookingModalOpen(false)}
            style={{
              padding: '0.35rem',
              color: 'var(--text-muted)',
              borderRadius: '6px'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Selected Match Summary */}
        <div style={{
          background: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '0.85rem 1rem',
          marginBottom: '1.25rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
            <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>
              {selectedDate} ({isSelectedDateFriday ? 'Friday Rate' : 'Regular Day'})
            </span>
            <span style={{ fontWeight: 600, color: isSelectedDateFriday ? 'var(--friday-text)' : 'var(--primary)' }}>
              {sessionPrice} Tk / slot
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {selectedSlotsInfo.map((slot) => (
              <span 
                key={slot.id} 
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-main)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px'
                }}
              >
                {slot.label}
              </span>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleBookingSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Captain Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="form-input"
                placeholder="Your Name"
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
                placeholder="+880 1712-345678"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Team Name</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="form-input"
                placeholder="Team / Club"
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Email (Optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="player@gmail.com"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem', marginBottom: '0.5rem' }}>
              {['bKash', 'Nagad', 'Rocket', 'Cash'].map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    padding: '0.5rem 0.25rem',
                    borderRadius: 'var(--radius-sm)',
                    textAlign: 'center',
                    backgroundColor: paymentMethod === method ? 'var(--primary-subtle)' : 'var(--bg-surface)',
                    border: paymentMethod === method ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                    color: paymentMethod === method ? 'var(--primary-text)' : 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {method === 'Cash' ? 'Counter' : method}
                </button>
              ))}
            </div>

            {paymentMethod !== 'Cash' ? (
              <div style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-color)',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)'
              }}>
                Send to {paymentMethod}: <strong>01620811108</strong> • Optional Trx ID:
                <input
                  type="text"
                  value={txId}
                  onChange={(e) => setTxId(e.target.value)}
                  placeholder="e.g. BK123456"
                  className="form-input"
                  style={{ marginTop: '0.35rem', padding: '0.35rem 0.65rem', fontSize: '0.85rem' }}
                />
              </div>
            ) : (
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                padding: '0.35rem 0'
              }}>
                You can pay cash directly at the Turf Mymensingh counter before kickoff.
              </div>
            )}
          </div>

          {/* Pricing Total */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '0.85rem',
            marginTop: '0.85rem',
            marginBottom: '1.25rem'
          }}>
            <div>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total ({selectedSlotIds.length} hrs):</span>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {totalAmount.toLocaleString()} BDT
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary btn-lg"
            >
              {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
