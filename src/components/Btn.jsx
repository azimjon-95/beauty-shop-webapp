import { T } from '../theme';

export default function Btn({ children, onClick, small, full, outline, red, disabled, style }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled
          ? 'rgba(255,255,255,0.05)'
          : outline ? 'transparent'
          : red ? 'rgba(255,60,70,0.12)'
          : `linear-gradient(135deg,${T.pink},#c2345e)`,
        color: disabled ? T.muted : outline ? T.pink : red ? '#ff4d5a' : '#fff',
        border: outline ? `1.5px solid ${T.pink}` : red ? `1.5px solid rgba(255,60,70,0.3)` : 'none',
        borderRadius: small ? 10 : 14,
        padding: small ? '8px 14px' : full ? '13px 16px' : '11px 20px',
        fontSize: small ? 13 : 14,
        fontWeight: 700,
        fontFamily: 'DM Sans, sans-serif',
        cursor: disabled ? 'not-allowed' : 'pointer',
        width: full ? '100%' : 'auto',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        boxShadow: (outline || red || disabled) ? 'none' : '0 4px 16px rgba(232,82,122,0.3)',
        transition: 'opacity .15s, transform .1s',
        opacity: disabled ? 0.5 : 1,
        flexShrink: 0,
        minHeight: small ? 36 : 44,
        WebkitTapHighlightColor: 'transparent',
        touchAction: 'manipulation',
        ...style,
      }}
    >
      {children}
    </button>
  );
}
