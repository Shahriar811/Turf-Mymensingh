import React from 'react';
import { useTurf } from '../context/TurfContext';
import turfLogo from '../assets/turf-logo.png';
import { 
  X, 
  Printer, 
  Share2, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle 
} from 'lucide-react';

export const TicketModal = () => {
  const { activeTicketBooking, setActiveTicketBooking, turfInfo } = useTurf();

  if (!activeTicketBooking) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `⚽ *Turf Mymensingh Match Pass*\n` +
      `Booking Ref: ${activeTicketBooking.bookingCode}\n` +
      `Date: ${activeTicketBooking.date}\n` +
      `Time: ${activeTicketBooking.slotLabel}\n` +
      `Team: ${activeTicketBooking.teamName}\n` +
      `Status: ${activeTicketBooking.paymentStatus} (${activeTicketBooking.totalAmount} BDT)`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveTicketBooking(null)}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '440px', padding: '1.5rem' }}
      >
        {/* Close */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem' }}>
          <button 
            onClick={() => setActiveTicketBooking(null)}
            style={{
              padding: '0.25rem',
              color: 'var(--text-muted)'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Printable Pass Card */}
        <div className="printable-pass" style={{
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          backgroundColor: 'var(--bg-surface)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '0.85rem',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <img 
                src={turfLogo} 
                alt="Turf Mymensingh" 
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'contain', backgroundColor: '#ffffff', border: '1px solid var(--border-color)' }} 
              />
              <div>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', margin: 0 }}>
                  Turf Mymensingh
                </h3>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Official Match Pass
                </div>
              </div>
            </div>

            <span className="badge badge-available">
              {activeTicketBooking.paymentStatus}
            </span>
          </div>

          {/* Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Date
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {activeTicketBooking.date}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Time Slot
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary)' }}>
                {activeTicketBooking.slotLabel}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Team
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {activeTicketBooking.teamName}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Booking Ref
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {activeTicketBooking.bookingCode}
              </div>
            </div>
          </div>

          {/* Location & Amount */}
          <div style={{
            background: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.65rem 0.85rem',
            fontSize: '0.82rem',
            marginBottom: '1rem'
          }}>
            <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>
              📍 Motun Bazar, Mymensingh
            </div>
            <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Amount: <strong>{activeTicketBooking.totalAmount} BDT</strong> ({activeTicketBooking.paymentMethod})
            </div>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textAlign: 'center' }}>
            Please arrive 15 minutes before kickoff with rubber stud turf shoes.
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
          <button onClick={handlePrint} className="btn btn-secondary btn-sm">
            <Printer size={15} /> Print Pass
          </button>
          <button onClick={handleWhatsAppShare} className="btn btn-secondary btn-sm">
            <Share2 size={15} /> WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
