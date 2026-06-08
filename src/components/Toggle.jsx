import { T } from '../theme';

export default function Toggle({ on, onClick }) {
  return (
    <div
      onClick={onClick}
      role="switch"
      aria-checked={on}
      style={{
        width: 52,
        height: 30,
        cursor: 'pointer',
        borderRadius: 15,
        background: on ? `linear-gradient(135deg,${T.pink},#c2345e)` : 'rgba(255,255,255,0.1)',
        position: 'relative',
        transition: 'background .25s',
        boxShadow: on ? `0 4px 12px rgba(232,82,122,0.4)` : 'inset 0 1px 3px rgba(0,0,0,0.3)',
        flexShrink: 0,
        touchAction: 'manipulation',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 3,
        left: on ? 25 : 3,
        width: 24,
        height: 24,
        background: '#fff',
        borderRadius: '50%',
        transition: 'left .25s cubic-bezier(.34,1.56,.64,1)',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}
