import { useState, useEffect } from 'react';
import { api } from '../api';
import { Card, Btn, Toggle, Toast, useToast } from '../components';
import { T } from '../theme';
import {
  AiOutlinePlus, AiOutlineClose, AiOutlineCheck,
  AiOutlineDelete, AiOutlineClockCircle, AiOutlineMessage,
} from 'react-icons/ai';

export default function Reply() {
  const [cfg,      setCfg]      = useState(null);
  const [wait,     setWait]     = useState(3);
  const [showForm, setShowForm] = useState(false);
  const [kws,      setKws]      = useState('');
  const [reply,    setReply]    = useState('');
  const [saving,   setSaving]   = useState(false);
  const { toast, show } = useToast();

  const load = async () => {
    try {
      const d = await api.getReply();
      setCfg(d);
      setWait(d.wait_minutes || 3);
    } catch {}
  };
  useEffect(() => { load(); }, []);

  const toggle   = async () => { try { const r = await api.toggleReply(); if (r.ok) { show(r.message); load(); } } catch {} };
  const saveWait = async () => { try { const r = await api.setWait(wait); if (r.ok) show(r.message); } catch {} };

  const addRule = async () => {
    const keywords = kws.split(',').map(s => s.trim()).filter(Boolean);
    if (!keywords.length || !reply.trim()) return show('Maydonlarni to\'ldiring', 'error');
    setSaving(true);
    try {
      const r = await api.addRule({ keywords, reply: reply.trim() });
      if (r.ok) { show('✅ Qo\'shildi'); setKws(''); setReply(''); setShowForm(false); load(); }
      else show(r.message || 'Xatolik', 'error');
    } catch { show('Server bilan bog\'lanib bo\'lmadi', 'error'); }
    setSaving(false);
  };

  const del = async id => {
    if (!confirm('O\'chirasizmi?')) return;
    try { const r = await api.deleteRule(id); if (r.ok) { show('✅ O\'chirildi'); load(); } } catch {}
  };

  return (
    <div style={{ padding: '20px 16px' }}>
      <Toast toast={toast} />

      <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: T.text, marginBottom: 18 }}>
        Avtomatik Javob
      </div>

      {/* Status card */}
      <Card glow>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13, flexShrink: 0,
              background: cfg?.enabled ? 'rgba(76,217,122,.12)' : 'rgba(255,255,255,.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AiOutlineMessage size={20} color={cfg?.enabled ? '#4cd97a' : T.muted} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: T.text, fontSize: 14 }}>Holati</div>
              <div style={{ fontSize: 12, marginTop: 2, color: cfg?.enabled ? '#4cd97a' : T.muted }}>
                {cfg?.enabled ? '✓ Faol — bot javob bermoqda' : "✗ O'chiq"}
              </div>
            </div>
          </div>
          <Toggle on={cfg?.enabled} onClick={toggle} />
        </div>
      </Card>

      {/* Wait time */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <AiOutlineClockCircle size={18} color={T.gold} />
          <span style={{ fontWeight: 700, color: T.text, fontSize: 14 }}>Kutish vaqti</span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[1, 3, 5, 10].map(m => (
            <div
              key={m}
              onClick={() => setWait(m)}
              style={{
                flex: 1, padding: '10px 4px', textAlign: 'center',
                background: wait === m ? 'rgba(232,82,122,.15)' : 'rgba(255,255,255,.04)',
                border: `1.5px solid ${wait === m ? T.pink : 'transparent'}`,
                borderRadius: 12, fontSize: 14, fontWeight: 700,
                color: wait === m ? T.pink : T.muted,
                cursor: 'pointer', transition: 'all .15s',
                minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              {m}dq
            </div>
          ))}
        </div>
        <Btn full outline onClick={saveWait}>
          <AiOutlineCheck size={15} />
          Saqlash
        </Btn>
        <p style={{ fontSize: 11, color: T.muted, marginTop: 8, textAlign: 'center' }}>
          Sen {wait} daqiqa javob bermasan — bot o'zi javob beradi
        </p>
      </Card>

      {/* Rules header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '.5px' }}>
          Qoidalar ({cfg?.rules?.length || 0})
        </div>
        <Btn small onClick={() => setShowForm(o => !o)}>
          {showForm ? <AiOutlineClose size={13} /> : <AiOutlinePlus size={13} />}
          {showForm ? 'Yopish' : "Qo'shish"}
        </Btn>
      </div>

      {showForm && (
        <Card style={{ border: `1.5px solid rgba(232,82,122,.3)`, background: T.card2, animation: 'fadeUp .3s ease', marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 6 }}>
            Kalit so'zlar (vergul bilan)
          </div>
          <input placeholder="salom, ssalom, hi" value={kws} onChange={e => setKws(e.target.value)} />
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 6, marginTop: 12 }}>
            Javob matni
          </div>
          <textarea placeholder="Vaalaykum assalom! 💕" value={reply} onChange={e => setReply(e.target.value)} style={{ marginBottom: 4 }} />
          <div style={{ marginTop: 12 }}>
            <Btn full onClick={addRule} disabled={saving}>
              <AiOutlineCheck size={16} />
              {saving ? 'Saqlanmoqda...' : 'Saqlash'}
            </Btn>
          </div>
        </Card>
      )}

      {cfg?.rules?.length === 0 && (
        <div style={{ textAlign: 'center', padding: '30px 20px', color: T.muted }}>
          <AiOutlineMessage size={44} color="rgba(232,82,122,0.15)" />
          <div style={{ marginTop: 10, fontSize: 14 }}>Hali qoida qo'shilmagan</div>
        </div>
      )}

      {cfg?.rules?.map((r, i) => (
        <div key={r.id} style={{ animation: `fadeUp .3s ease ${i * .04}s both` }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                  {r.keywords.map(k => (
                    <span key={k} style={{
                      background: 'rgba(232,82,122,.1)', color: T.pinkL,
                      borderRadius: 7, padding: '3px 9px', fontSize: 11, fontWeight: 700,
                    }}>{k}</span>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {r.reply}
                </div>
              </div>
              <Btn small red onClick={() => del(r.id)} style={{ flexShrink: 0 }}>
                <AiOutlineDelete size={14} color="#ff4d5a" />
              </Btn>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
