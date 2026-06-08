import { useState, useEffect, useRef } from 'react';
import { api } from '../api';
import { Card, Btn, Toast, useToast } from '../components';
import { T } from '../theme';
import { AiOutlineUpload, AiOutlineClose, AiOutlinePicture } from 'react-icons/ai';

export default function Images() {
  const [images,    setImages]    = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();
  const { toast, show } = useToast();

  const load = async () => {
    try { const d = await api.getImages(); setImages(d || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  const upload = async e => {
    const files = e.target.files;
    if (!files.length) return;
    setUploading(true);
    const fd = new FormData();
    for (const f of files) fd.append('files', f);
    try {
      const r = await api.uploadImages(fd);
      if (r.ok) { show(r.message || '✅ Yuklandi'); load(); }
      else show('Xatolik yuz berdi', 'error');
    } catch { show('Yuklashda xatolik', 'error'); }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const remove = async name => {
    if (!confirm('Rasmni o\'chirasizmi?')) return;
    try { const r = await api.deleteImage(name); if (r.ok) { show("✅ O'chirildi"); load(); } } catch {}
  };

  return (
    <div style={{ padding: '20px 16px' }}>
      <Toast toast={toast} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: T.text }}>
          Rasmlar
        </div>
        <span style={{
          fontSize: 12, fontWeight: 700,
          background: 'rgba(232,82,122,.1)',
          padding: '5px 12px', borderRadius: 8, color: T.pink,
        }}>
          {images.length} ta
        </span>
      </div>

      {/* Upload zone */}
      <div style={{
        background: 'rgba(232,82,122,.04)',
        border: '2px dashed rgba(232,82,122,.22)',
        borderRadius: 20, padding: '28px 20px',
        textAlign: 'center', marginBottom: 18,
      }}>
        <div style={{
          width: 54, height: 54, borderRadius: 16,
          background: 'rgba(232,82,122,.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 12px',
        }}>
          <AiOutlineUpload size={24} color={T.pink} />
        </div>
        <div style={{ fontWeight: 700, color: T.text, fontSize: 15 }}>Rasm yuklash</div>
        <div style={{ fontSize: 12, color: T.muted, marginTop: 4, marginBottom: 16, lineHeight: 1.5 }}>
          JPG, PNG, WebP<br />Bir nechta tanlash mumkin
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          onChange={upload}
          style={{ display: 'none' }}
        />
        <Btn onClick={() => fileRef.current?.click()} disabled={uploading}>
          <AiOutlineUpload size={15} />
          {uploading ? 'Yuklanmoqda...' : 'Tanlash'}
        </Btn>
      </div>

      {images.length === 0 && !uploading && (
        <div style={{ textAlign: 'center', padding: '20px', color: T.muted }}>
          <AiOutlinePicture size={48} color="rgba(232,82,122,0.12)" />
          <div style={{ marginTop: 10, fontSize: 13 }}>Hali rasm yo'q</div>
        </div>
      )}

      {images.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {images.map(img => (
            <div key={img.name} style={{
              position: 'relative', aspectRatio: '1',
              borderRadius: 14, overflow: 'hidden',
              border: `1px solid ${T.border}`,
            }}>
              <img
                src={img.url}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
              <button
                onClick={() => remove(img.name)}
                style={{
                  position: 'absolute', top: 5, right: 5,
                  background: 'rgba(255,40,50,.85)',
                  border: 'none', borderRadius: 7,
                  padding: '5px 6px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backdropFilter: 'blur(4px)',
                  touchAction: 'manipulation',
                }}
              >
                <AiOutlineClose size={12} color="#fff" />
              </button>
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(transparent, rgba(0,0,0,.65))',
                padding: '16px 5px 5px',
                fontSize: 9, color: 'rgba(255,255,255,.75)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {img.name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
