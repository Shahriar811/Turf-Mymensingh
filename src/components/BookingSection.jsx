import React from 'react';
import { useTurf } from '../context/TurfContext';
import { getTodayDateString } from '../data/seedData';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Check, 
  Lock, 
  ArrowRight,
  Info
} from 'lucide-react';

export const BookingSection = () => {
  const { 
    turfInfo, 
    timeSlots, 
    selectedDate, 
    setSelectedDate, 
    selectedSlotIds, 
    toggleSlotSelection, 
    clearSlotSelection, 
    isFriday, 
    getSessionPriceForDate, 
    getSlotStatus, 
    setIsBookingModalOpen 
  } = useTurf();

  // Generate 7-day pill carousel
  const dateOptions = Array.from({ length: 7 }).map((_, i) => {
    const dStr = getTodayDateString(i);
    const parts = dStr.split('-');
    const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = dateObj.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = dateObj.getDate();
    const isFri = dateObj.getDay() === 5;
    return {
      dateStr: dStr,
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${dayName}, ${dayNum} ${monthName}`,
      shortDay: dayName,
      dayNum,
      isFri
    };
  });

  const isSelectedDateFriday = isFriday(selectedDate);
  const currentSessionPrice = getSessionPriceForDate(selectedDate);

  const [slotFilter, setSlotFilter] = React.useState('all'); // 'all' | 'available' | 'unavailable'
  const [sortBy, setSortBy] = React.useState('time'); // 'time' | 'available_first' | 'unavailable_first'

  const availableSlotsCount = timeSlots.filter(
    (slot) => getSlotStatus(selectedDate, slot.id).isAvailable
  ).length;

  const unavailableSlotsCount = timeSlots.length - availableSlotsCount;

  // Apply Filter and Sort
  let displaySlots = [...timeSlots];

  if (slotFilter === 'available') {
    displaySlots = displaySlots.filter((slot) => getSlotStatus(selectedDate, slot.id).isAvailable);
  } else if (slotFilter === 'unavailable') {
    displaySlots = displaySlots.filter((slot) => !getSlotStatus(selectedDate, slot.id).isAvailable);
  }

  if (sortBy === 'available_first') {
    displaySlots.sort((a, b) => {
      const aAvail = getSlotStatus(selectedDate, a.id).isAvailable ? 1 : 0;
      const bAvail = getSlotStatus(selectedDate, b.id).isAvailable ? 1 : 0;
      return bAvail - aAvail;
    });
  } else if (sortBy === 'unavailable_first') {
    displaySlots.sort((a, b) => {
      const aAvail = getSlotStatus(selectedDate, a.id).isAvailable ? 1 : 0;
      const bAvail = getSlotStatus(selectedDate, b.id).isAvailable ? 1 : 0;
      return aAvail - bAvail;
    });
  }

  const totalSelectedPrice = selectedSlotIds.length * currentSessionPrice;

  return (
    <section id="booking-section" style={{
      padding: '3.5rem 0 5rem 0'
    }}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            1-Hour Session Booking
          </div>
          <h2 className="section-title">Select Date & Time Slot</h2>
          <p className="section-subtitle">
            Choose your match date and playing hour. Real-time availability prevents double booking.
          </p>
        </div>

        {/* Date Selector Box */}
        <div className="card-panel" style={{
          padding: '1.25rem',
          marginBottom: '1.75rem'
        }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CalendarIcon size={18} color="var(--primary)" />
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Playing Date</span>
            </div>

            {/* Custom Date Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Other Date:</span>
              <input
                type="date"
                value={selectedDate}
                min={getTodayDateString(0)}
                onChange={(e) => {
                  if (e.target.value) {
                    setSelectedDate(e.target.value);
                    clearSlotSelection();
                  }
                }}
                className="form-input"
                style={{ width: 'auto', padding: '0.35rem 0.65rem', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* 7-Day Clean Pill Carousel */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}>
            {dateOptions.map((opt) => {
              const isSelected = selectedDate === opt.dateStr;
              return (
                <button
                  key={opt.dateStr}
                  onClick={() => {
                    setSelectedDate(opt.dateStr);
                    clearSlotSelection();
                  }}
                  style={{
                    padding: '0.65rem 0.5rem',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center',
                    backgroundColor: isSelected 
                      ? (opt.isFri ? 'var(--friday-accent)' : 'var(--primary)')
                      : 'var(--bg-surface-subtle)',
                    color: isSelected ? '#ffffff' : 'var(--text-main)',
                    border: isSelected 
                      ? '1px solid transparent'
                      : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all var(--transition)'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', opacity: isSelected ? 0.9 : 0.65 }}>
                    {opt.shortDay}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0.1rem 0' }}>
                    {opt.dayNum}
                  </div>
                  <div style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: isSelected ? '#ffffff' : (opt.isFri ? 'var(--friday-text)' : 'var(--primary)')
                  }}>
                    {opt.isFri ? `${turfInfo.fridayPrice} Tk` : `${turfInfo.regularPrice} Tk`}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pricing & Date Notice */}
          <div style={{
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            backgroundColor: isSelectedDateFriday ? 'var(--friday-subtle)' : 'var(--primary-subtle)',
            border: isSelectedDateFriday ? '1px solid var(--friday-border)' : '1px solid var(--primary-border)'
          }}>
            <div style={{ fontSize: '0.88rem' }}>
              <span style={{ fontWeight: 700, color: isSelectedDateFriday ? 'var(--friday-text)' : 'var(--primary-text)' }}>
                {isSelectedDateFriday ? '★ Friday Special Rate' : '● Standard Session Rate'}:
              </span>{' '}
              <span style={{ color: 'var(--text-main)' }}>
                <strong>{selectedDate}</strong> ({isSelectedDateFriday ? 'Friday' : 'Saturday–Thursday'}) • {availableSlotsCount} of {timeSlots.length} slots available
              </span>
            </div>

            <div style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: isSelectedDateFriday ? 'var(--friday-text)' : 'var(--primary-text)'
            }}>
              {currentSessionPrice} BDT <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ 1 hour</span>
            </div>
          </div>
        </div>

        {/* Filter & Sort Controls Bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.25rem',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          {/* Quick Filter Buttons: All, Available, Unavailable */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '0.2rem' }}>Filter:</span>
            
            <button
              type="button"
              onClick={() => setSlotFilter('all')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: slotFilter === 'all' ? 'var(--text-main)' : 'var(--bg-surface)',
                color: slotFilter === 'all' ? '#ffffff' : 'var(--text-main)',
                border: slotFilter === 'all' ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
                cursor: 'pointer'
              }}
            >
              All Slots ({timeSlots.length})
            </button>

            <button
              type="button"
              onClick={() => setSlotFilter('available')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: slotFilter === 'available' ? 'var(--primary)' : 'var(--bg-surface)',
                color: slotFilter === 'available' ? '#ffffff' : 'var(--primary-text)',
                border: slotFilter === 'available' ? '1px solid var(--primary)' : '1px solid var(--primary-border)',
                cursor: 'pointer'
              }}
            >
              ✓ Available ({availableSlotsCount})
            </button>

            <button
              type="button"
              onClick={() => setSlotFilter('unavailable')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: slotFilter === 'unavailable' ? 'var(--status-booked-text)' : 'var(--bg-surface)',
                color: slotFilter === 'unavailable' ? '#ffffff' : 'var(--status-booked-text)',
                border: slotFilter === 'unavailable' ? '1px solid var(--status-booked-text)' : '1px solid var(--status-booked-border)',
                cursor: 'pointer'
              }}
            >
              🔒 Unavailable / Booked ({unavailableSlotsCount})
            </button>
          </div>

          {/* Sort Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select"
              style={{
                width: 'auto',
                padding: '0.35rem 0.65rem',
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <option value="time">Time (Chronological 6 AM - 12 AM)</option>
              <option value="available_first">Available Slots First</option>
              <option value="unavailable_first">Unavailable / Booked First</option>
            </select>
          </div>
        </div>

        {/* 18 1-Hour Time Slots Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '0.75rem',
          marginBottom: '3rem'
        }}>
          {displaySlots.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)', background: 'var(--bg-surface)', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              No slots match your selected filter for {selectedDate}.
            </div>
          ) : (
            displaySlots.map((slot) => {
            const slotStatus = getSlotStatus(selectedDate, slot.id);
            const isSelected = selectedSlotIds.includes(slot.id);
            const isBooked = slotStatus.status === 'Booked';
            const isBlocked = slotStatus.status === 'Blocked';
            const isAvailable = slotStatus.isAvailable;

            return (
              <div
                key={slot.id}
                onClick={() => {
                  if (isAvailable) {
                    toggleSlotSelection(slot.id);
                  }
                }}
                className={`card-panel slot-card ${isAvailable ? 'slot-card-available' : ''} ${isSelected ? 'animate-pop' : ''}`}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  cursor: isAvailable ? 'pointer' : 'not-allowed',
                  position: 'relative',
                  backgroundColor: isSelected 
                    ? '#f0fdf4'
                    : isBooked
                    ? 'var(--status-booked-bg)'
                    : isBlocked
                    ? 'var(--status-blocked-bg)'
                    : 'var(--bg-surface)',
                  borderColor: isSelected
                    ? '#86efac'
                    : isBooked
                    ? 'var(--status-booked-border)'
                    : isBlocked
                    ? 'var(--status-blocked-border)'
                    : 'var(--border-color)',
                  boxShadow: isSelected ? '0 4px 12px rgba(16, 185, 129, 0.15)' : undefined,
                  opacity: isBooked || isBlocked ? 0.75 : 1
                }}
              >
                {/* Top Row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.4rem'
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {slot.period}
                  </span>

                  {isSelected && (
                    <span className="badge badge-selected">
                      <Check size={11} /> Selected
                    </span>
                  )}

                  {!isSelected && isAvailable && (
                    <span className="badge badge-available">
                      Available
                    </span>
                  )}

                  {isBooked && (
                    <span className="badge badge-booked">
                      <Lock size={10} /> Booked
                    </span>
                  )}

                  {isBlocked && (
                    <span className="badge" style={{ background: 'var(--status-blocked-bg)', color: 'var(--status-blocked-text)' }}>
                      Blocked
                    </span>
                  )}
                </div>

                {/* Kickoff Time */}
                <div style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: isBooked ? 'var(--status-booked-text)' : isSelected ? '#166534' : 'var(--text-main)',
                  marginBottom: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <Clock size={15} color={isSelected ? '#166534' : isBooked ? 'var(--status-booked-text)' : 'var(--primary)'} />
                  {slot.label}
                </div>

                {/* Duration & Price */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '0.4rem',
                  marginTop: '0.4rem'
                }}>
                  <span>1 Hour Session</span>
                  <strong style={{ color: isSelectedDateFriday ? 'var(--friday-text)' : 'var(--primary)' }}>
                    {currentSessionPrice} BDT
                  </strong>
                </div>

                {/* Occupant Info if booked */}
                {isBooked && (
                  <div style={{
                    marginTop: '0.4rem',
                    fontSize: '0.75rem',
                    color: 'var(--status-booked-text)',
                    fontWeight: 600,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    Booked by: {slotStatus.teamName || 'Player Team'}
                  </div>
                )}

                {isBlocked && (
                  <div style={{
                    marginTop: '0.4rem',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)'
                  }}>
                    {slotStatus.reason || 'Pitch Maintenance'}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

        {/* Clean Sticky Bottom Bar when 1+ slots selected */}
        {selectedSlotIds.length > 0 && (
          <div className="sticky-dock-slide" style={{
            position: 'fixed',
            bottom: '1.25rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 2rem)',
            maxWidth: '680px',
            zIndex: 800,
            backgroundColor: 'var(--text-main)',
            color: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '0.85rem 1.25rem',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem'
          }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#a7f3d0', fontWeight: 600 }}>
                {selectedSlotIds.length} Session(s) Selected • {selectedDate}
              </div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                Total: {totalSelectedPrice.toLocaleString()} BDT
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={clearSlotSelection}
                className="btn btn-sm"
                style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#ffffff' }}
              >
                Clear
              </button>

              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="btn btn-primary"
                style={{ backgroundColor: 'var(--primary)', color: '#ffffff' }}
              >
                Book Selected Slots <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
