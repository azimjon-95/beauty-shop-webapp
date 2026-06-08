import { useState } from 'react';
import { T } from './theme';
import Home   from './pages/Home';
import Posts  from './pages/Posts';
import Reply  from './pages/Reply';
import Groups from './pages/Groups';
import Images from './pages/Images';
import {
  AiOutlineHome, AiFillHome,
  AiOutlineCalendar, AiFillCalendar,
  AiOutlineMessage, AiFillMessage,
  AiOutlinePicture, AiFillPicture,
} from 'react-icons/ai';
import { MdGroups, MdOutlineGroups } from 'react-icons/md';

const NAV = [
  { id: 'home',   label: 'Bosh',     Icon: AiOutlineHome,     IconActive: AiFillHome     },
  { id: 'posts',  label: 'Postlar',  Icon: AiOutlineCalendar, IconActive: AiFillCalendar },
  { id: 'reply',  label: 'Javob',    Icon: AiOutlineMessage,  IconActive: AiFillMessage  },
  { id: 'groups', label: 'Guruhlar', Icon: MdOutlineGroups,   IconActive: MdGroups       },
  { id: 'images', label: 'Rasmlar',  Icon: AiOutlinePicture,  IconActive: AiFillPicture  },
];

const PAGES = { home: Home, posts: Posts, reply: Reply, groups: Groups, images: Images };

export default function App() {
  const [tab, setTab]     = useState('home');
  const [stats, setStats] = useState(null);
  const Page = PAGES[tab];

  return (
    <div style={{ background: T.bg, minHeight: '100vh' }}>
      {/* Top glow */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 180, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(232,82,122,.1) 0%, transparent 70%)',
      }} />

      {/* Page Content */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        paddingBottom: 'calc(64px + env(safe-area-inset-bottom, 0px))',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}>
        <Page stats={stats} setStats={setStats} />
      </div>

      {/* Bottom Nav */}
      <nav style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        background: 'rgba(20,7,12,.97)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `1px solid ${T.border}`,
        display: 'flex',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        zIndex: 100,
        height: 'calc(64px + env(safe-area-inset-bottom, 0px))',
        alignItems: 'stretch',
      }}>
        {NAV.map(n => {
          const active = tab === n.id;
          const IconComp = active ? n.IconActive : n.Icon;
          return (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                color: active ? T.pink : T.muted,
                fontSize: 10,
                fontWeight: active ? 700 : 500,
                fontFamily: 'DM Sans, sans-serif',
                transition: 'color .2s',
                position: 'relative',
                paddingTop: 8,
                paddingBottom: 6,
                minHeight: 64,
                touchAction: 'manipulation',
              }}
            >
              {/* Active indicator */}
              {active && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 28,
                  height: 3,
                  borderRadius: '0 0 3px 3px',
                  background: `linear-gradient(90deg, ${T.pink}, #c2345e)`,
                  boxShadow: `0 0 8px ${T.pink}`,
                }} />
              )}
              <div style={{
                width: 36, height: 36,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: active ? 'rgba(232,82,122,0.12)' : 'transparent',
                transition: 'background .2s',
              }}>
                <IconComp size={21} color={active ? T.pink : T.muted} />
              </div>
              <span style={{ lineHeight: 1 }}>{n.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
