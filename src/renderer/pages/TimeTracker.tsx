import React, { useState, useEffect, useRef } from 'react'

const weekHours = [
  { day: 'MON', pct: 38,  label: '2.1h' },
  { day: 'TUE', pct: 86,  label: '4.8h' },
  { day: 'WED', pct: 57,  label: '3.2h' },
  { day: 'THU', pct: 100, label: '5.6h' },
  { day: 'FRI', pct: 80,  label: '4.5h', active: true },
  { day: 'SAT', pct: 2,   label: '0h'   },
  { day: 'SUN', pct: 2,   label: '0h'   },
]

const TimeTracker: React.FC = () => {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const toggleTimer = () => {
    if (!running) {
      setRunning(true)
      intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
    } else {
      setRunning(false)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }

  const resetTimer = () => {
    setRunning(false)
    setSeconds(0)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0')
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${h}:${m}:${sec}`
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">TIME_TRACKER</div>
          <div className="page-sub">ACTIVE SESSION · devzen</div>
        </div>
        <span className={`tag ${running ? 'tag-green' : 'tag-yellow'}`}>
          {running ? 'SESSION ACTIVE' : 'SESSION PAUSED'}
        </span>
      </div>

      <div className="grid-2">
        {/* Timer panel */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">◈ ACTIVE TIMER</div>
          </div>

          <div style={{ textAlign: 'center', padding: '20px 0 8px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '52px', color: 'var(--text-primary)', letterSpacing: '3px', lineHeight: 1 }}>
              {fmt(seconds)}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--text-darker)', letterSpacing: '3px', marginTop: '8px', marginBottom: '16px' }}>
              CURRENT SESSION DURATION
            </div>
            <button className="btn-timer" onClick={toggleTimer}>
              {running ? '⏸ PAUSE' : '▶ START'}
            </button>
            <button className="btn-timer secondary" onClick={resetTimer}>↺ RESET</button>
          </div>

          <hr className="divider" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', textAlign: 'center' }}>
            {[{ label: 'TODAY', val: '4.5h' }, { label: 'THIS WEEK', val: '18.2h' }, { label: 'THIS MONTH', val: '62.0h' }].map(s => (
              <div key={s.label}>
                <div className="stat-label">{s.label}</div>
                <div className="mono" style={{ fontSize: '16px', color: 'var(--text-primary)' }}>{s.val}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {/* Daily hours bar chart */}
          <div className="panel" style={{ marginBottom: '12px' }}>
            <div className="panel-header">
              <div className="panel-title">▸ DAILY HOURS THIS WEEK</div>
            </div>
            <div className="bar-chart" style={{ height: '80px' }}>
              {weekHours.map((d) => (
                <div key={d.day} className="bar-wrap">
                  <div className={`bar${d.active ? ' active' : ''}`} style={{ height: `${d.pct}%` }} />
                  <div className="bar-label">{d.day}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Session log */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">▸ SESSION LOG</div>
            </div>
            {[
              { day: 'TODAY', duration: '4h 31m', project: 'devzen · ongoing', cls: 'log-added' },
              { day: 'THU',   duration: '5h 36m', project: 'devzen',          cls: 'log-modified' },
              { day: 'WED',   duration: '3h 12m', project: 'devzen',          cls: 'log-modified' },
              { day: 'TUE',   duration: '4h 48m', project: 'portfolio-site',  cls: 'log-modified' },
            ].map((s, i) => (
              <div key={i} className="log-row">
                <span className="log-time">{s.day}</span>
                <span className={s.cls} style={{ minWidth: '70px' }}>{s.duration}</span>
                <span className="log-file">{s.project}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TimeTracker
