import React from 'react'

const Tasks: React.FC = () => {
  const inProgress = [
    { text: 'Build file watcher renderer UI', tag: 'TODAY',    tagClass: 'tag-yellow' },
    { text: 'Git analytics dashboard',        tag: 'DUE 15 MAR', tagClass: 'tag-red' },
    { text: 'Set up IPC preload bridge',      tag: 'IN REVIEW', tagClass: 'tag-blue' },
  ]

  const completed = [
    'Scaffold Electron + React + TS',
    'Configure vite.config.ts paths',
    'Initialize SQLite database schema',
  ]

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">MISSION_CONTROL</div>
          <div className="page-sub">TASKS & PROJECT OBJECTIVES</div>
        </div>
        <button className="btn">⊕ NEW TASK</button>
      </div>

      <div className="grid-4" style={{ marginBottom: '16px' }}>
        <div className="stat-card"><div className="stat-label">TOTAL</div><div className="stat-value">8</div></div>
        <div className="stat-card"><div className="stat-label">COMPLETED</div><div className="stat-value" style={{ color: 'var(--green)' }}>3</div></div>
        <div className="stat-card"><div className="stat-label">IN PROGRESS</div><div className="stat-value" style={{ color: 'var(--yellow)' }}>3</div></div>
        <div className="stat-card"><div className="stat-label">OVERDUE</div><div className="stat-value" style={{ color: '#9e3a3a' }}>2</div></div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">⬡ IN PROGRESS</div>
            <span className="tag tag-yellow">3 ACTIVE</span>
          </div>
          {inProgress.map((t, i) => (
            <div key={i} className="task-item">
              <div className="task-check" />
              <div className="task-text">{t.text}</div>
              <span className={`tag ${t.tagClass}`}>{t.tag}</span>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">✓ COMPLETED</div>
            <span className="tag tag-green">3 DONE</span>
          </div>
          {completed.map((t, i) => (
            <div key={i} className="task-item">
              <div className="task-check done" />
              <div className="task-text done">{t}</div>
              <span className="tag tag-green">DONE</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tasks
