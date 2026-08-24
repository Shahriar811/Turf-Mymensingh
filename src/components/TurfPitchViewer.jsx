import React, { useState } from 'react';
import { useTurf } from '../context/TurfContext';
import { 
  Sun, 
  Moon, 
  Users, 
  Maximize2, 
  Shield, 
  Info, 
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';

export const TurfPitchViewer = () => {
  const { turfInfo } = useTurf();
  const [isNightMode, setIsNightMode] = useState(true);
  const [formation, setFormation] = useState('6v6'); // 6v6 or 7v7

  // Positions for 6v6 (1-2-2-1) and 7v7 (1-2-3-1)
  const players6v6 = [
    { id: 1, role: 'GK', name: 'Goalkeeper', x: 8, y: 50, team: 'home' },
    { id: 2, role: 'CB', name: 'Defender (L)', x: 25, y: 28, team: 'home' },
    { id: 3, role: 'CB', name: 'Defender (R)', x: 25, y: 72, team: 'home' },
    { id: 4, role: 'CM', name: 'Midfielder (L)', x: 38, y: 35, team: 'home' },
    { id: 5, role: 'CM', name: 'Midfielder (R)', x: 38, y: 65, team: 'home' },
    { id: 6, role: 'ST', name: 'Striker', x: 46, y: 50, team: 'home' },

    { id: 7, role: 'ST', name: 'Striker', x: 54, y: 50, team: 'away' },
    { id: 8, role: 'CM', name: 'Midfielder (L)', x: 62, y: 35, team: 'away' },
    { id: 9, role: 'CM', name: 'Midfielder (R)', x: 62, y: 65, team: 'away' },
    { id: 10, role: 'CB', name: 'Defender (L)', x: 75, y: 28, team: 'away' },
    { id: 11, role: 'CB', name: 'Defender (R)', x: 75, y: 72, team: 'away' },
    { id: 12, role: 'GK', name: 'Goalkeeper', x: 92, y: 50, team: 'away' }
  ];

  const players7v7 = [
    ...players6v6.slice(0, 5),
    { id: 13, role: 'CAM', name: 'Playmaker', x: 42, y: 50, team: 'home' },
    { id: 6, role: 'ST', name: 'Striker', x: 47, y: 50, team: 'home' },
    { id: 7, role: 'ST', name: 'Striker', x: 53, y: 50, team: 'away' },
    { id: 14, role: 'CAM', name: 'Playmaker', x: 58, y: 50, team: 'away' },
    ...players6v6.slice(7)
  ];

  const activePlayers = formation === '7v7' ? players7v7 : players6v6;

  return (
    <section id="pitch-section" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-glass)'
    }}>
      <div className="container-custom">
        <div className="section-header">
          <div className="section-tag">
            <Activity size={14} /> LIVE ARENA VISUALIZER
          </div>
          <h2 className="section-title">Turf Mymensingh Arena Pitch</h2>
          <p className="section-subtitle">
            Engineered with FIFA-grade 50mm artificial grass, calibrated shock-pads, and stadium floodlights for unmatched touch and grip.
          </p>
        </div>

        {/* Control Bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          {/* Format Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Format:</span>
            <div style={{
              display: 'inline-flex',
              background: 'rgba(10, 26, 18, 0.9)',
              border: '1px solid var(--border-glass)',
              borderRadius: 'var(--radius-full)',
              padding: '3px'
            }}>
              <button
                onClick={() => setFormation('6v6')}
                style={{
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full)',
                  background: formation === '6v6' ? 'var(--turf-green)' : 'transparent',
                  color: formation === '6v6' ? '#042f1a' : 'var(--text-muted)'
                }}
              >
                6 vs 6 Tactical
              </button>
              <button
                onClick={() => setFormation('7v7')}
                style={{
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full)',
                  background: formation === '7v7' ? 'var(--turf-green)' : 'transparent',
                  color: formation === '7v7' ? '#042f1a' : 'var(--text-muted)'
                }}
              >
                7 vs 7 Full Pitch
              </button>
            </div>
          </div>

          {/* Stadium Lighting Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Lighting:</span>
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              className="btn btn-secondary btn-sm"
              style={{
                borderColor: isNightMode ? 'var(--turf-green-bright)' : 'var(--border-glass)',
                color: isNightMode ? 'var(--turf-green-bright)' : 'var(--text-main)'
              }}
            >
              {isNightMode ? (
                <>
                  <Zap size={14} /> 1000W Night Floodlights Active
                </>
              ) : (
                <>
                  <Sun size={14} /> Afternoon Daylight Mode
                </>
              )}
            </button>
          </div>
        </div>

        {/* The Football Pitch Graphic */}
        <div className="glass-panel" style={{
          padding: '1.25rem',
          position: 'relative',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          background: isNightMode 
            ? 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.15) 0%, rgba(5, 15, 10, 0.95) 100%)'
            : 'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.25) 0%, rgba(10, 30, 20, 0.95) 100%)'
        }}>
          {/* Pitch Container */}
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '2.1 / 1',
            minHeight: '340px',
            background: isNightMode
              ? 'repeating-linear-gradient(90deg, #0d3824 0px, #0d3824 60px, #0b2e1e 60px, #0b2e1e 120px)'
              : 'repeating-linear-gradient(90deg, #15803d 0px, #15803d 60px, #166534 60px, #166534 120px)',
            borderRadius: '16px',
            border: '3px solid rgba(255, 255, 255, 0.75)',
            boxShadow: isNightMode ? '0 0 45px rgba(0, 255, 135, 0.25), inset 0 0 50px rgba(0,0,0,0.5)' : '0 8px 30px rgba(0,0,0,0.5)',
            overflow: 'hidden'
          }}>
            {/* Center Line */}
            <div style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.65)',
              transform: 'translateX(-50%)'
            }} />

            {/* Center Circle */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              border: '2px solid rgba(255, 255, 255, 0.65)',
              transform: 'translate(-50%, -50%)'
            }} />

            {/* Center Spot */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              transform: 'translate(-50%, -50%)'
            }} />

            {/* Left Penalty Box (Home) */}
            <div style={{
              position: 'absolute',
              top: '22%',
              left: 0,
              width: '18%',
              height: '56%',
              border: '2px solid rgba(255, 255, 255, 0.65)',
              borderLeft: 'none'
            }} />

            {/* Left Goal Area */}
            <div style={{
              position: 'absolute',
              top: '36%',
              left: 0,
              width: '8%',
              height: '28%',
              border: '2px solid rgba(255, 255, 255, 0.65)',
              borderLeft: 'none'
            }} />

            {/* Left Goalpost */}
            <div style={{
              position: 'absolute',
              top: '40%',
              left: '-8px',
              width: '10px',
              height: '20%',
              backgroundColor: '#ffffff',
              borderRadius: '3px 0 0 3px',
              boxShadow: '0 0 10px #ffffff'
            }} />

            {/* Right Penalty Box (Away) */}
            <div style={{
              position: 'absolute',
              top: '22%',
              right: 0,
              width: '18%',
              height: '56%',
              border: '2px solid rgba(255, 255, 255, 0.65)',
              borderRight: 'none'
            }} />

            {/* Right Goal Area */}
            <div style={{
              position: 'absolute',
              top: '36%',
              right: 0,
              width: '8%',
              height: '28%',
              border: '2px solid rgba(255, 255, 255, 0.65)',
              borderRight: 'none'
            }} />

            {/* Right Goalpost */}
            <div style={{
              position: 'absolute',
              top: '40%',
              right: '-8px',
              width: '10px',
              height: '20%',
              backgroundColor: '#ffffff',
              borderRadius: '0 3px 3px 0',
              boxShadow: '0 0 10px #ffffff'
            }} />

            {/* Tactical Players on Pitch */}
            {activePlayers.map((player) => (
              <div
                key={player.id}
                title={`${player.name} (${player.role})`}
                style={{
                  position: 'absolute',
                  left: `${player.x}%`,
                  top: `${player.y}%`,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  zIndex: 10
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: player.team === 'home' ? '#10b981' : '#38bdf8',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  border: '2px solid #ffffff',
                  boxShadow: player.team === 'home' ? '0 0 12px #10b981' : '0 0 12px #38bdf8'
                }}>
                  {player.role}
                </div>
              </div>
            ))}

            {/* Floodlight Overlay Beam (Night Mode) */}
            {isNightMode && (
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 80%)',
                pointerEvents: 'none'
              }} />
            )}
          </div>

          {/* Pitch Specs Summary Bottom Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1.25rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-glass)'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Arena Dimensions</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>120 ft × 75 ft (Official 7s)</div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Grass Specification</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--turf-green-bright)' }}>50mm FIFA Quality Synthetic</div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Lighting Lumens</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fbbf24' }}>8× 1000W Stadium LED</div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Location</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>Maskanda, Mymensingh</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
