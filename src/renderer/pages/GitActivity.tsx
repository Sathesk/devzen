import React from 'react'

const weekData = [
  { day: 'MON', pct: 20 }, { day: 'TUE', pct: 55 }, { day: 'WED', pct: 35 },
  { day: 'THU', pct: 80 }, { day: 'FRI', pct: 100, active: true },
  { day: 'SAT', pct: 2  }, { day: 'SUN', pct: 2  },
]

const commits = [
  { hash: 'a3f7c2d', msg: 'feat: add IPC handlers for git',      author: 'Satheskanth', time: '2h ago',  added: '+89',  deleted: '-12', files: '3 files' },
  { hash: 'b1e9f04', msg: 'fix: vite renderer entry path',       author: 'Satheskanth', time: '4h ago',  added: '+5',   deleted: '-3',  files: '1 file'  },
  { hash: 'c8d2a11', msg: 'feat: initialize SQLite schema',      author: 'Satheskanth', time: '6h ago',  added: '+124', deleted: '-0',  files: '2 files' },
  { hash: 'd4f0b33', msg: 'chore: scaffold Electron + React',    author: 'Satheskanth', time: '8h ago',  added: '+210', deleted: '-0',  files: '12 files'},
]

const topFiles = [
  { name: 'db.ts',          pct: 90, count: '18x' },
  { name: 'vite.config.ts', pct: 60, count: '12x' },
  { name: 'App.tsx',        pct: 45, count: '9x'  },
  { name: 'gitHandler.ts',  pct: 30, count: '6x'  },
  { name: 'index.ts',       pct: 20, count: '4x'  },
]

const GitActivity: React.FC = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">GIT_ACTIVITY</div>
          <div className="page-sub">COMMIT HISTORY & FILE CHANGES · devzen</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <span className="tag tag-blue">main</span>
          <span className="tag tag-green">24 COMMITS</span>
        </div>
      </div>

      <div className="grid-4">
        <div className="stat-card"><div className="stat-label">COMMITS TODAY</div><div className="stat-value">7</div><div className="stat-delta">↑ +3 VS YESTERDAY</div></div>
        <div className="stat-card"><div className="stat-label">LINES ADDED</div><div className="stat-value" style={{ color: 'var(--green)' }}>+289</div></div>
        <div className="stat-card"><div className="stat-label">LINES DELETED</div><div className="stat-value" style={{ color: '#9e3a3a' }}>-53</div></div>
        <div className="stat-card"><div className="stat-label">FILES MODIFIED</div><div className="stat-value">11</div></div>
      </div>

      <div className="grid-2">
        {/* Commit History */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">◈ COMMIT HISTORY</div>
            <button className="panel-action">FILTER ▾</button>
          </div>
          {commits.map((c) => (
            <div key={c.hash} className="commit-item">
              <div className="commit-hash">{c.hash}</div>
              <div style={{ flex: 1 }}>
                <div className="commit-msg">{c.msg}</div>
                <div className="commit-sub">{c.author} · {c.time}</div>
              </div>
              <div className="commit-meta">
                <span style={{ color: 'var(--green)' }}>{c.added}</span>
                {' '}
                <span style={{ color: '#9e3a3a' }}>{c.deleted}</span>
                <br />
                <span style={{ color: 'var(--text-darker)' }}>{c.files}</span>
              </div>
            </div>
          ))}
        </div>

        <div>
          {/* Weekly bar chart */}
          <div className="panel" style={{ marginBottom: '12px' }}>
            <div className="panel-header">
              <div className="panel-title">▸ COMMITS THIS WEEK</div>
            </div>
            <div className="bar-chart">
              {weekData.map((d) => (
                <div key={d.day} className="bar-wrap">
                  <div className={`bar${d.active ? ' active' : ''}`} style={{ height: `${d.pct}%` }} />
                  <div className="bar-label">{d.day}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top changed files */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">▸ TOP CHANGED FILES</div>
            </div>
            {topFiles.map((f) => (
              <div key={f.name} className="progress-row">
                <div className="progress-label">{f.name}</div>
                <div className="progress-bg"><div className="progress-fill" style={{ width: `${f.pct}%` }} /></div>
                <div className="progress-val">{f.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GitActivity
