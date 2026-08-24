import React from 'react';
import { useTurf } from '../context/TurfContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export const NotificationToast = () => {
  const { notifications } = useTurf();

  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {notifications.map((n) => {
        let Icon = Info;
        let iconColor = 'var(--turf-green-bright)';

        if (n.type === 'success') {
          Icon = CheckCircle2;
          iconColor = 'var(--turf-green-bright)';
        } else if (n.type === 'warning') {
          Icon = AlertTriangle;
          iconColor = 'var(--gold-accent)';
        } else if (n.type === 'error') {
          Icon = XCircle;
          iconColor = 'var(--crimson-booked)';
        }

        return (
          <div key={n.id} className="toast-item">
            <Icon size={22} style={{ color: iconColor, flexShrink: 0 }} />
            <div style={{ flex: 1, fontSize: '0.9rem', lineHeight: '1.4' }}>
              {n.message}
            </div>
          </div>
        );
      })}
    </div>
  );
};
