import { useEffect } from 'react';
import { api } from '../api';
import { Card } from '../components';
import { T } from '../theme';
import {
  AiOutlineTeam, AiOutlineCalendar,
  AiOutlineMessage, AiOutlinePicture,
  AiOutlinePoweroff,
} from 'react-icons/ai';

export default function Home({ stats, setStats }) {
  useEffect(() => {
    api.stats().then(s => s && setStats(s)).catch(() => {});
  }, []);

  const items = [
    { Icon: AiOutlineTeam,     val: stats?.groups ?? '—', label: 'Guruhlar', color: T.pink,    bg: 'rgba(232,82,122,.12)' },
    { Icon: AiOutlineCalendar, val: stats?.posts  ?? '—', label: 'Postlar',  color: T.gold,    bg: 'rgba(212,168,83,.12)' },
    { Icon: AiOutlineMessage,  val: stats?.rules  ?? '—', label: 'Javoblar', color: '#9b7fff', bg: 'rgba(155,127,255,.12)' },
    { Icon: AiOutlinePicture,  val: stats?.images ?? '—', label: 'Rasmlar',  color: T.rose,    bg: 'rgba(255,143,171,.12)' },
  ];

  return (
    <div style={{ padding: '20px 16px' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        marginBottom: 24, animation: 'fadeUp .4s ease',
      }}>
        <div style={{
          width: 54, height: 54, borderRadius: 18, flexShrink: 0,
          background: `linear-gradient(135deg,${T.pink},#8b1a3a)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, boxShadow: '0 8px 24px rgba(232,82,122,.4)',
        }}>💄</div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: T.text, fontFamily: 'Playfair Display, serif', lineHeight: 1.2 }}>
            💕 Lady Shop
          </div>
          <div style={{ fontSize: 12, color: T.muted, marginTop: 3 }}>Bot boshqaruvi</div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 10, marginBottom: 14,
        animation: 'fadeUp .4s ease .05s both',
      }}>
        {items.map((s, i) => (
          <div key={i} style={{
            background: T.card, borderRadius: 18, padding: '16px 14px',
            border: `1px solid ${T.border}`, position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: -12, right: -12,
              width: 64, height: 64, borderRadius: '50%', background: s.bg,
            }} />
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: s.bg, display: 'flex', alignItems: 'center',
              justifyContent: 'center', marginBottom: 10,
            }}>
              <s.Icon size={20} color={s.color} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 4, fontWeight: 600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Auto reply status */}
      <Card glow style={{ animation: 'fadeUp .4s ease .1s both' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13,
              background: 'rgba(232,82,122,.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <AiOutlineMessage size={20} color={T.pink} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: T.text, fontSize: 14 }}>Avtomatik Javob</div>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>
                {stats?.waitMinutes ?? 3} daqiqa kutadi
              </div>
            </div>
          </div>
          <div style={{
            padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700,
            background: stats?.autoReplyEnabled !== false ? 'rgba(80,200,100,.12)' : 'rgba(255,60,70,.12)',
            color: stats?.autoReplyEnabled !== false ? '#4cd97a' : '#ff4d5a',
          }}>
            {stats?.autoReplyEnabled !== false ? '✓ Yoqiq' : "O'chiq"}
          </div>
        </div>
      </Card>

      {/* Info */}
      <div style={{
        background: 'rgba(232,82,122,.05)', borderRadius: 16, padding: 14,
        border: '1px solid rgba(232,82,122,.1)', animation: 'fadeUp .4s ease .15s both',
      }}>
        <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>
          🌹 Postlar belgilangan vaqtda guruhlaringizga avtomatik yuboriladi.<br />
          💕 Savollarga bot o'zi javob beradi.
        </p>
      </div>
    </div>
  );
}
