import React from 'react';

const BodyMetric = ({ top, left, label, value, align = 'right', dotColor = '#3b82f6' }) => {
  const isRight = align === 'right';
  
  return (
    <div style={{
      position: 'absolute',
      top: `${top}%`,
      left: `${left}%`,
      width: 0, 
      height: 0,
      zIndex: 10
    }}>
      {/* The glowing dot (centered exactly on top/left) */}
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        transform: 'translate(-50%, -50%)',
        width: 14,
        height: 14,
        borderRadius: '50%',
        backgroundColor: dotColor,
        boxShadow: `0 0 0 6px ${dotColor}40`,
        zIndex: 2,
      }} />

      {/* The container for SVG and text extending outward */}
      <div style={{
        position: 'absolute',
        left: isRight ? '8px' : 'auto',
        right: !isRight ? '8px' : 'auto',
        top: '0',
        transform: 'translateY(-50%)',
        display: 'flex',
        alignItems: 'center',
        flexDirection: isRight ? 'row' : 'row-reverse',
      }}>
        <svg width="30" height="20" style={{ 
          transform: !isRight ? 'scaleX(-1)' : 'none',
          overflow: 'visible'
        }}>
          <path 
             d="M 0,10 C 10,10 15,10 30,10" 
             fill="none" 
             stroke="#94a3b8" 
             strokeWidth="1.5"
             strokeDasharray="4 2"
          />
        </svg>

        <div style={{
          marginLeft: isRight ? 8 : 0,
          marginRight: !isRight ? 8 : 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: isRight ? 'flex-start' : 'flex-end',
          color: 'var(--text1)',
          fontFamily: 'sans-serif',
          whiteSpace: 'nowrap',
          textShadow: '0 2px 4px rgba(0,0,0,0.5)'
        }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{value}</div>
        </div>
      </div>
    </div>
  );
};

export default function HumanBodyModel({ metrics = {} }) {
  // Provided metrics mapping or fallback values
  const { chest = '44.5', waist = '34', hip = '42.5' } = metrics;

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      maxWidth: '400px', 
      margin: '0 auto',
      background: 'transparent',
      borderRadius: '24px',
      padding: '10px',
    }}>
      <div style={{ position: 'relative', width: '100%', height: '450px', display: 'flex', justifyContent: 'center' }}>
        <img 
          src="/human-body.png" 
          alt="3D Anatomical Human Body" 
          style={{ height: '100%', objectFit: 'contain', opacity: 0.95 }} 
        />
        
        {/* Render points appropriately mapped to the new upper body torso and boxer briefs */}
        <BodyMetric top={30} left={68} label="Chest (in)" value={chest} align="right" />
        <BodyMetric top={48} left={32} label="Waist (in)" value={waist} align="left" />
        <BodyMetric top={60} left={68} label="Hip (in)" value={hip} align="right" />
      </div>
    </div>
  );
}
