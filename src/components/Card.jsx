import { T } from '../theme';

export default function Card({ children, style, glow }) {
  return (
    <div style={{
      background: T.card,
      borderRadius: 18,
      padding: '14px 16px',
      marginBottom: 12,
      border: `1px solid ${T.border}`,
      boxShadow: glow ? `0 0 24px rgba(232,82,122,0.1), 0 2px 8px rgba(0,0,0,0.2)` : '0 2px 8px rgba(0,0,0,0.15)',
      ...style,
    }}>
      {children}
    </div>
  );
}
