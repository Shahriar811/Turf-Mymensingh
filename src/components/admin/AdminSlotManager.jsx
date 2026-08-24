import React, { useState } from 'react';
import { useTurf } from '../../context/TurfContext';
import { getTodayDateString } from '../../data/seedData';
import { PlusCircle, Lock, Unlock } from 'lucide-react';

export const AdminSlotManager = () => {
  const { 
    timeSlots, 
    blockedSlots, 
    blockSlot, 
    unblockSlot, 
    createBooking, 
    getSlotStatus, 
    getSessionPriceForDate, 
    isFriday 
  } = useTurf();

  // Walk-in state
  const [walkInDate, setWalkInDate] = useState(getTodayDateString(0));
  const [walkInSlotId, setWalkInSlotId] = useState(timeSlots[0].id);
  const [walkInCaptain, setWalkInCaptain] = useState('');
  const [walkInTeam, setWalkInTeam] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');

  // Maintenance state
  const [blockDate, setBlockDate] = useState(getTodayDateString(0));
  const [blockSlotId, setBlockSlotId] = useState(timeSlots[0].id);
  const [blockReason, setBlockReason] = useState('Pitch Maintenance');

  const handleCreateWalkIn = (e) => {
    e.preventDefault();
    if (!walkInCaptain || !walkInPhone) {
      alert('Enter Captain Name and Phone.');
      return;
    }

    const res = createBooking({
      date: walkInDate,
      slotIds: [walkInSlotId],
      customerName: walkInCaptain,
      teamName: walkInTeam || `${walkInCaptain}'s Team`,
      phone: walkInPhone,
      email: 'counter@turfmymensingh.com',
      paymentMethod: 'Cash',
      txId: 'COUNTER-CASH',
      selectedAddOns: [],
      notes: 'Counter Walk-in',
      bookedByRole: 'admin'
    });

    if (res.success) {
      setWalkInCaptain('');
      setWalkInTeam('');
      setWalkInPhone('');
    }
  };

  const handleBlockSlot = (e) => {
    e.preventDefault();
    blockSlot(blockDate, blockSlotId, blockReason);
  };

  const isWalkInFri = isFriday(walkInDate);
  const walkInPrice = getSessionPriceForDate(walkInDate);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: 0 }}>Slot Control & Walk-ins</h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
          Create counter bookings or block slots for turf maintenance
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.25rem'
      }}>
        {/* Card 1: Counter Walk-in */}
        <div className="card-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PlusCircle size={18} color="var(--primary)" /> Walk-In / Phone Booking
          </h3>

          <form onSubmit={handleCreateWalkIn}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <div>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  required
                  value={walkInDate}
                  min={getTodayDateString(0)}
                  onChange={(e) => setWalkInDate(e.target.value)}
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">1-Hour Slot</label>
                <select
                  value={walkInSlotId}
                  onChange={(e) => setWalkInSlotId(e.target.value)}
                  className="form-select"
                >
                  {timeSlots.map((s) => {
                    const status = getSlotStatus(walkInDate, s.id);
                    return (
                      <option key={s.id} value={s.id} disabled={!status.isAvailable}>
                        {s.label} {!status.isAvailable ? `(${status.status})` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem',
              marginBottom: '0.75rem'
            }}>
              Rate: <strong>{walkInPrice} BDT</strong> ({isWalkInFri ? 'Friday Rate' : 'Regular Rate'})
            </div>

            <div className="form-group">
              <label className="form-label">Captain Name *</label>
              <input
                type="text"
                required
                value={walkInCaptain}
                onChange={(e) => setWalkInCaptain(e.target.value)}
                placeholder="Captain Name"
                className="form-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginBottom: '1rem' }}>
              <div>
                <label className="form-label">Team Name</label>
                <input
                  type="text"
                  value={walkInTeam}
                  onChange={(e) => setWalkInTeam(e.target.value)}
                  placeholder="Team Name"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  placeholder="+880 1700..."
                  className="form-input"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
              Confirm Walk-in Booking
            </button>
          </form>
        </div>

        {/* Card 2: Block Slot for Maintenance */}
        <div className="card-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Lock size={18} color="var(--friday-accent)" /> Pitch Maintenance Block
          </h3>

          <form onSubmit={handleBlockSlot}>
            <div className="form-group">
              <label className="form-label">Date to Block</label>
              <input
                type="date"
                required
                value={blockDate}
                min={getTodayDateString(0)}
                onChange={(e) => setBlockDate(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">1-Hour Time Slot</label>
              <select
                value={blockSlotId}
                onChange={(e) => setBlockSlotId(e.target.value)}
                className="form-select"
              >
                {timeSlots.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Reason</label>
              <select
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
                className="form-select"
              >
                <option value="Pitch Grooming & Maintenance">Pitch Grooming & Maintenance</option>
                <option value="Floodlight Maintenance">Floodlight Maintenance</option>
                <option value="Private Event">Private Tournament / Event</option>
                <option value="Rain Protocol">Rain Drainage Protocol</option>
              </select>
            </div>

            <button type="submit" className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: '0.5rem' }}>
              Block This Slot
            </button>
          </form>
        </div>
      </div>

      {/* Blocked Slots List */}
      <div className="card-panel" style={{ padding: '1.25rem' }}>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '0.85rem' }}>
          Active Blocked Slots ({blockedSlots.length})
        </h3>

        {blockedSlots.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            No slots currently blocked. All slots are open for online booking.
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.65rem' }}>
            {blockedSlots.map((b, idx) => {
              const slotInfo = timeSlots.find((s) => s.id === b.slotId);
              return (
                <div
                  key={idx}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-surface-subtle)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {b.date} • {slotInfo ? slotInfo.label : b.slotId}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {b.reason}
                    </div>
                  </div>

                  <button
                    onClick={() => unblockSlot(b.date, b.slotId)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.25rem 0.5rem' }}
                    title="Unblock slot"
                  >
                    <Unlock size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
