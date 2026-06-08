import { useState, useEffect } from 'react';
import { api } from '../api';
import { Card, Btn, Toast, useToast } from '../components';
import { T } from '../theme';
import {
  AiOutlinePlus, AiOutlineClose, AiOutlineCheck,
  AiOutlineDelete, AiOutlineCalendar,
} from 'react-icons/ai';
import { MdOutlineGroups } from 'react-icons/md';

const TYPES = {
  text:       '✍️ Faqat matn',
  image:      '🖼️ Faqat rasm',
  'image+text': '📸 Rasm + Matn',
  album:      '🗂️ Albom',
};

const Label = ({ c }) => (
  <div style={{
    fontSize: 11, color: T.muted, fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '.6px',
    marginBottom: 6, marginTop: 12,
  }}>{c}</div>
);

const Badge = ({ children, color = T.pink }) => (
  <span style={{
    background: color + '22', color,
    borderRadius: 8, padding: '3px 9px',
    fontSize: 11, fontWeight: 700,
    display: 'inline-block',
  }}>{children}</span>
);

export default function Posts() {
  const [posts,  setPosts]  = useState([]);
  const [groups, setGroups] = useState([]);
  const [images, setImages] = useState([]);
  const [open,   setOpen]   = useState(false);
  const [saving, setSaving] = useState(false);
  const [form,   setForm]   = useState({ id: '', time: '09:00', groups: [], type: 'text', images: [], text: '' });
  const { toast, show } = useToast();

  const load = async () => {
    try {
      const [s, g, imgs] = await Promise.all([api.getSchedule(), api.getGroups(), api.getImages()]);
      setPosts(s.posts || []);
      setGroups(g || []);
      setImages(imgs || []);
    } catch {}
  };
  useEffect(() => { load(); }, []);

  const tgGroup = u => setForm(f => ({
    ...f, groups: f.groups.includes(u) ? f.groups.filter(x => x !== u) : [...f.groups, u],
  }));
  const tgImg = n => setForm(f => ({
    ...f, images: f.images.includes(n) ? f.images.filter(x => x !== n) : [...f.images, n],
  }));

  const save = async () => {
    if (!form.id.trim())    return show('Post nomini kiriting', 'error');
    if (!form.groups.length) return show('Guruh tanlang', 'error');
    setSaving(true);
    try {
      const r = await api.addPost(form);
      if (r.ok) {
        show('✅ Saqlandi');
        setForm({ id: '', time: '09:00', groups: [], type: 'text', images: [], text: '' });
        setOpen(false);
        load();
      } else show(r.message || 'Xatolik', 'error');
    } catch { show('Server bilan bog\'lanib bo\'lmadi', 'error'); }
    setSaving(false);
  };

  const remove = async id => {
    if (!confirm('O\'chirasizmi?')) return;
    try {
      const r = await api.deletePost(id);
      if (r.ok) { show('✅ O\'chirildi'); load(); }
    } catch {}
  };

  const needImg = ['image', 'image+text', 'album'].includes(form.type);
  const needTxt = ['text', 'image+text', 'album'].includes(form.type);

  return (
    <div style={{ padding: '20px 16px' }}>
      <Toast toast={toast} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: T.text }}>
          Postlar
        </div>
        <Btn small onClick={() => setOpen(o => !o)}>
          {open ? <AiOutlineClose size={15} /> : <AiOutlinePlus size={15} />}
          {open ? 'Yopish' : "Qo'shish"}
        </Btn>
      </div>

      {open && (
        <Card style={{ border: `1.5px solid rgba(232,82,122,.3)`, background: T.card2, animation: 'fadeUp .3s ease', marginBottom: 16 }}>
          <Label c="Post nomi" />
          <input
            placeholder="ertalab_salom"
            value={form.id}
            onChange={e => setForm(f => ({ ...f, id: e.target.value }))}
          />

          <Label c="Vaqt" />
          <input
            type="time"
            value={form.time}
            onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
          />

          <Label c="Post turi" />
          <select
            value={form.type}
            onChange={e => setForm(f => ({ ...f, type: e.target.value, images: [] }))}
          >
            {Object.entries(TYPES).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>

          <Label c="Guruhlar" />
          {groups.length === 0 && (
            <div style={{ fontSize: 13, color: T.muted, padding: '10px 0' }}>
              Hali guruh qo'shilmagan
            </div>
          )}
          {groups.map(g => (
            <div
              key={g.id}
              onClick={() => tgGroup(g.username)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 12px',
                background: form.groups.includes(g.username) ? 'rgba(232,82,122,.1)' : 'rgba(255,255,255,.03)',
                borderRadius: 12, marginBottom: 6, cursor: 'pointer',
                border: `1.5px solid ${form.groups.includes(g.username) ? T.pink : 'transparent'}`,
                transition: 'all .15s',
              }}
            >
              <div style={{
                width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                background: form.groups.includes(g.username) ? T.pink : 'rgba(255,255,255,.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {form.groups.includes(g.username) && <AiOutlineCheck size={13} color="#fff" />}
              </div>
              <div>
                <div style={{ fontSize: 13, color: T.text, fontWeight: 600 }}>{g.name}</div>
                <div style={{ fontSize: 11, color: T.pink }}>{g.username}</div>
              </div>
            </div>
          ))}

          {needImg && (
            <>
              <Label c="Rasmlar" />
              {images.length === 0 && (
                <div style={{ fontSize: 13, color: T.muted, paddingBottom: 8 }}>Hali rasm yuklanmagan</div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 4 }}>
                {images.map(img => (
                  <div
                    key={img.name}
                    onClick={() => tgImg(img.name)}
                    style={{
                      width: 68, height: 68, borderRadius: 12, overflow: 'hidden',
                      cursor: 'pointer',
                      border: `2.5px solid ${form.images.includes(img.name) ? T.pink : 'transparent'}`,
                      position: 'relative', flexShrink: 0,
                    }}
                  >
                    <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    {form.images.includes(img.name) && (
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(232,82,122,.35)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <AiOutlineCheck size={22} color="#fff" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {needTxt && (
            <>
              <Label c="Matn" />
              <textarea
                placeholder="💕 Post matni..."
                value={form.text}
                onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                style={{ marginBottom: 4 }}
              />
            </>
          )}

          <div style={{ marginTop: 14 }}>
            <Btn full onClick={save} disabled={saving}>
              <AiOutlineCheck size={16} />
              {saving ? 'Saqlanmoqda...' : 'Saqlash'}
            </Btn>
          </div>
        </Card>
      )}

      {posts.length === 0 && !open && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: T.muted }}>
          <AiOutlineCalendar size={48} color="rgba(232,82,122,0.2)" />
          <div style={{ marginTop: 12, fontSize: 14 }}>Hali post qo'shilmagan</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Yuqoridagi "Qo'shish" tugmasini bosing</div>
        </div>
      )}

      {posts.map((p, i) => (
        <div key={p.id} style={{ animation: `fadeUp .3s ease ${i * .04}s both` }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
                  <Badge>{p.time}</Badge>
                  <Badge color={T.gold}>{TYPES[p.type]?.split(' ').slice(1).join(' ') || p.type}</Badge>
                </div>
                <div style={{ fontWeight: 700, color: T.text, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.id}
                </div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.groups.join(', ')}
                </div>
              </div>
              <Btn small red onClick={() => remove(p.id)} style={{ flexShrink: 0 }}>
                <AiOutlineDelete size={14} color="#ff4d5a" />
              </Btn>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
