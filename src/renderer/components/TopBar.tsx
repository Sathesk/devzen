import React from 'react'

interface TopBarProps {
  onNewProject: () => void
}

const TopBar: React.FC<TopBarProps> = ({ onNewProject }) => {
  const [time, setTime] = React.useState('')

  React.useEffect(() => {
    const tick = () => {
      const n = new Date()
      const h = (n.getHours() % 12 || 12).toString().padStart(2, '0')
      const m = n.getMinutes().toString().padStart(2, '0')
      const s = n.getSeconds().toString().padStart(2, '0')
      const ap = n.getHours() >= 12 ? 'PM' : 'AM'
      setTime(`${h}:${m}:${s} ${ap}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', height: '48px', borderBottom: '1px solid #1e1e1e',
      background: '#0d0d0d', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--red)', letterSpacing: '2px' }}>
        <div style={{ width: '18px', height: '18px', background: 'var(--red)', transform: 'rotate(45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '6px', height: '6px', background: '#0d0d0d' }} />
        </div>
        DEVZEN_0.1
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red-light)', letterSpacing: '1px' }}>
          {time}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '4px 10px', border: '1px solid var(--red-border)',
          fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--red-light)', letterSpacing: '1px',
        }}>
          <div style={{ width: '5px', height: '5px', background: 'var(--red)', borderRadius: '50%', animation: 'dzpulse 2s infinite' }} />
          ENGINE ACTIVE
        </div>
        <button className="btn" onClick={onNewProject}>⊕ NEW PROJECT</button>
      </div>

      <style>{`@keyframes dzpulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  )
}

export default TopBar
