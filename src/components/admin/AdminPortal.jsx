import React, { useState } from 'react';
import { useTurf } from '../../context/TurfContext';
import { AdminDashboard } from './AdminDashboard';
import { AdminBookings } from './AdminBookings';
import { AdminSlotManager } from './AdminSlotManager';
import { AdminPricing } from './AdminPricing';
import { AdminCustomers } from './AdminCustomers';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Sliders, 
  DollarSign, 
  Users, 
  ArrowLeft 
} from 'lucide-react';

export const AdminPortal = ({ onBackToPlayerView }) => {
  const { bookings, blockedSlots } = useTurf();
  const [activeSubTab, setActiveSubTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: `Bookings (${bookings.length})`, icon: CalendarDays },
    { id: 'slots', label: `Slots & Blocks (${blockedSlots.length})`, icon: Sliders },
    { id: 'pricing', label: 'Pricing & Info', icon: DollarSign },
    { id: 'customers', label: 'Players', icon: Users }
  ];

  return (
    <section style={{ padding: '2.5rem 0 5rem 0' }}>
      <div className="container-custom">
        {/* Top Header */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#7c3aed', fontWeight: 700, textTransform: 'uppercase' }}>
              Turf Mymensingh Admin
            </div>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--text-main)', margin: 0 }}>
              Management Portal
            </h1>
          </div>

          <button onClick={onBackToPlayerView} className="btn btn-secondary btn-sm">
            <ArrowLeft size={14} /> Back to Player View
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          gap: '0.4rem',
          overflowX: 'auto',
          paddingBottom: '0.5rem',
          marginBottom: '1.75rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeSubTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveSubTab(t.id)}
                style={{
                  padding: '0.5rem 0.9rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  whiteSpace: 'nowrap',
                  backgroundColor: isActive ? '#7c3aed' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-muted)'
                }}
              >
                <Icon size={15} /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Subtab Contents */}
        {activeSubTab === 'dashboard' && <AdminDashboard onNavigateSubTab={setActiveSubTab} />}
        {activeSubTab === 'bookings' && <AdminBookings />}
        {activeSubTab === 'slots' && <AdminSlotManager />}
        {activeSubTab === 'pricing' && <AdminPricing />}
        {activeSubTab === 'customers' && <AdminCustomers />}
      </div>
    </section>
  );
};
