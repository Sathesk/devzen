import React from 'react'

export type PageName = 'dashboard' | 'projects' | 'git' | 'timer' | 'tasks' | 'docs'

interface NavItem {
  id: PageName
  label: string
  badge?: number
  icon: React.ReactNode
}

interface SidebarProps {
  active: PageName
  onChange: (page: PageName) => void
}

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" style={{ flexShrink: 0, opacity: 'inherit' }}>
    {children}
  </svg>
)

const navItems: NavItem[] = [
  {
    id: 'dashboard', label: 'Dashboard',
    icon: <Icon><rect fill="currentColor" x="1" y="1" width="5" height="5" rx="1"/><rect fill="currentColor" x="8" y="1" width="5" height="5" rx="1"/><rect fill="currentColor" x="1" y="8" width="5" height="5" rx="1"/><rect fill="currentColor" x="8" y="8" width="5" height="5" rx="1"/></Icon>,
  },
  {
    id: 'projects', label: 'Projects', badge: 3,
    icon: <Icon><path fill="currentColor" d="M1 2h12v2H1V2zm0 4h12v2H1V6zm0 4h8v2H1v-2z"/></Icon>,
  },
  {
    id: 'git', label: 'Git Activity', badge: 12,
    icon: <Icon><circle cx="7" cy="7" r="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M7 1v3M7 10v3M1 7h3M10 7h3" fill="none" stroke="currentColor" strokeWidth="1.5"/></Icon>,
  },
  {
    id: 'timer', label: 'Time Tracker',
    icon: <Icon><circle cx="7" cy="8" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M7 3.5V2M5.5 2h3M7 6v2.2l1.5 1" fill="none" stroke="currentColor" strokeWidth="1.5"/></Icon>,
  },
  {
    id: 'tasks', label: 'Tasks', badge: 5,
    icon: <Icon><path fill="currentColor" d="M1 2h12v2H1V2zm0 4h8v2H1V6zm0 4h9v2H1v-2z"/></Icon>,
  },
  {
    id: 'docs', label: 'Documents',
    icon: <Icon><rect x="2" y="1" width="9" height="12" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M4 4h5M4 7h5M4 10h3" fill="none" stroke="currentColor" strokeWidth="1.5"/></Icon>,
  },
]

const Sidebar: React.FC<SidebarProps> = ({ active, onChange }) => {
  return (
    <div style={{
      width: '200px', background: '#0d0d0d', borderRight: '1px solid #1a1a1a',
      display: 'flex', flexDirection: 'column', flexShrink: 0, padding: '12px 0', overflowY: 'auto',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: '#333', letterSpacing: '2px', padding: '0 16px 6px' }}>
        MAIN
      </div>

      {navItems.slice(0, 3).map(item => (
        <NavButton key={item.id} item={item} active={active === item.id} onClick={() => onChange(item.id)} />
      ))}

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: '#333', letterSpacing: '2px', padding: '10px 16px 6px' }}>
        TOOLS
      </div>

      {navItems.slice(3).map(item => (
        <NavButton key={item.id} item={item} active={active === item.id} onClick={() => onChange(item.id)} />
      ))}
    </div>
  )
}

const NavButton: React.FC<{ item: NavItem; active: boolean; onClick: () => void }> = ({ item, active, onClick }) => {
  const [hovered, setHovered] = React.useState(false)
  const isOn = active || hovered

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '10px 16px', cursor: 'pointer', transition: 'all 0.15s',
        borderLeft: `2px solid ${active ? 'var(--red)' : hovered ? 'var(--red-border)' : 'transparent'}`,
        fontSize: '12px', fontWeight: 600, letterSpacing: '1.5px',
        color: active ? 'var(--red)' : hovered ? 'var(--red-light)' : '#444',
        background: active ? 'var(--red-hover)' : hovered ? '#ff2d2d08' : 'transparent',
        textTransform: 'uppercase',
      }}
    >
      <span style={{ opacity: isOn ? 1 : 0.5 }}>{item.icon}</span>
      {item.label}
      {item.badge !== undefined && (
        <div style={{
          marginLeft: 'auto', background: 'var(--red-dim)', color: 'var(--red-light)',
          fontFamily: 'var(--font-mono)', fontSize: '9px', padding: '1px 5px',
        }}>
          {item.badge}
        </div>
      )}
    </div>
  )
}

export default Sidebar
