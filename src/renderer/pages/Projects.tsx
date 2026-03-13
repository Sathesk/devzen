import React from 'react'

const Projects: React.FC = () => {
  const projects = [
    {
      name: 'devzen', path: 'D:/IT5106/project folder/devzen',
      status: 'ACTIVE', statusClass: 'tag-green', branch: 'main',
      commits: 24, files: 38, hours: 12.5, lastCommit: '2 HRS AGO', lastCommitColor: 'var(--red-light)',
      active: true,
    },
    {
      name: 'portfolio-site', path: 'D:/Projects/portfolio-site',
      status: 'IDLE', statusClass: 'tag-yellow', branch: 'develop',
      commits: 67, files: 112, hours: 34.0, lastCommit: '3 DAYS AGO', lastCommitColor: 'var(--text-dim)',
      active: false,
    },
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">PROJECT_REGISTRY</div>
          <div className="page-sub">MONITORED REPOSITORIES · {projects.length} ACTIVE</div>
        </div>
        <button className="btn">⊕ ADD REPOSITORY</button>
      </div>

      <div className="folder-path">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="var(--red)">
          <path d="M1 3h4l1.5 2H12v6H1V3z"/>
        </svg>
        <div className="folder-path-text">D:/IT5106 - Final Year Project/project folder/devzen</div>
        <span className="tag tag-green">WATCHING</span>
      </div>

      {projects.map((p) => (
        <div key={p.name} className={`project-card${p.active ? ' active' : ''}`}>
          <div className="panel-header">
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: p.active ? 'var(--text-primary)' : 'var(--text-muted)', letterSpacing: '1px' }}>
                {p.name}
              </div>
              <div className="mono-sm" style={{ color: 'var(--text-darker)', marginTop: '2px' }}>{p.path}</div>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <span className={`tag ${p.statusClass}`}>{p.status}</span>
              <span className="tag tag-blue">{p.branch}</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
            {[
              { label: 'COMMITS',      value: p.commits,   color: p.active ? 'var(--text-primary)' : 'var(--text-muted)' },
              { label: 'FILES CHANGED',value: p.files,     color: p.active ? 'var(--text-primary)' : 'var(--text-muted)' },
              { label: 'HOURS LOGGED', value: p.hours,     color: p.active ? 'var(--text-primary)' : 'var(--text-muted)' },
              { label: 'LAST COMMIT',  value: p.lastCommit,color: p.lastCommitColor, small: true },
            ].map((s, i) => (
              <div key={i}>
                <div className="stat-label">{s.label}</div>
                <div className="mono" style={{ fontSize: s.small ? '13px' : '18px', color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Projects
