import { useState, useEffect } from 'react';
import { api } from '../api';
import { Card, Btn, Toast, useToast } from '../components';
import { T } from '../theme';
import {
  AiOutlinePlus, AiOutlineClose, AiOutlineCheck, AiOutlineDelete,
} from 'react-icons/ai';
import { MdOutlineGroups } from 'react-icons/md';

const COLORS = [T.pink, T.gold, '#9b7fff', T.rose, '#4cd97a', '#64b5f6'];
const EMOJIS = ['💕', '🌸', '💄', '🌹', '✨', '🛍️'];

export default function Groups() {
  const [groups,   setGroups]   = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [name,     setName]     = useState('');
  const [username, setUsername] = useState('');
  const [saving,   setSaving]   = useState(false);
  const { toast, show } = useToast();

  const load = async () => {
    try { const d = await api.getGroups(); setGroups(d || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!name.trim() || !username.trim()) return show('Maydonlarni to\'ldiring', 'error');
    setSaving(true);
    try {
      const r = await api.addGroup({ name: name.trim(), username: username.trim() });
      if (r.ok) { show("✅ Qo'shildi"); setName(''); setUsername(''); setShowForm(false); load(); }
      else show(r.message || 'Xatolik', 'error');
    } catch { show('Server bilan bog\'lanib bo\'lmadi', 'error'); }
    setSaving(false);
  };

  const remove = async (id, gname) => {
    if (!confirm(`"${gname}" ni o'chirasizmi?`)) return;
    try { const r = await api.deleteGroup(id); if (r.ok) { show("✅ O'chirildi"); load(); } } catch {}
  };

  return (
    <div style={{ padding: '20px 16px' }}>
      <Toast toast={toast} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: T.text }}>
          Guruhlar
        </div>
        <Btn small onClick={() => setShowForm(o => !o)}>
          {showForm ? <AiOutlineClose size={14} /> : <AiOutlinePlus size={14} />}
          {showForm ? 'Yopish' : "Qo'shish"}
        </Btn>
      </div>

      {showForm && (
        <Card style={{ border: `1.5px solid rgba(232,82,122,.3)`, background: T.card2, animation: 'fadeUp .3s ease', marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 6 }}>
            Guruh nomi
          </div>
          <input placeholder="💕 Lady Shop" value={name} onChange={e => setName(e.target.value)} />
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 6, marginTop: 12 }}>
            Username
          </div>
          <input placeholder="@ladyshop_pop" value={username} onChange={e => setUsername(e.target.value)} />
          <div style={{ marginTop: 14 }}>
            <Btn full onClick={add} disabled={saving}>
              <AiOutlineCheck size={16} />
              {saving ? 'Qo\'shilmoqda...' : "Qo'shish"}
            </Btn>
          </div>
        </Card>
      )}

      {groups.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: T.muted }}>
          <MdOutlineGroups size={52} color="rgba(232,82,122,0.15)" />
          <div style={{ marginTop: 12, fontSize: 14 }}>Hali guruh qo'shilmagan</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Yuqoridagi "Qo'shish" tugmasini bosing</div>
        </div>
      )}

      {groups.map((g, i) => (
        <div key={g.id} style={{ animation: `fadeUp .3s ease ${i * .05}s both` }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 16, flexShrink: 0,
                background: `linear-gradient(135deg, ${COLORS[i % COLORS.length]}33, ${COLORS[i % COLORS.length]}11)`,
                border: `1.5px solid ${COLORS[i % COLORS.length]}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22,
              }}>
                {EMOJIS[i % EMOJIS.length]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: T.text, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {g.name}
                </div>
                <div style={{ fontSize: 12, color: T.pink, marginTop: 3, fontWeight: 600 }}>
                  {g.username}
                </div>
              </div>
              <Btn small red onClick={() => remove(g.id, g.name)} style={{ flexShrink: 0 }}>
                <AiOutlineDelete size={14} color="#ff4d5a" />
              </Btn>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
