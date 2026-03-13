import React from 'react'

interface DashboardProps {
  onNavigate: (page: string) => void
}

const heatData = [1,0,0,0,0,1,2,3,4,5,5,4,3,2,4,5,3,2,1,0,0,0,0,0]

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <div className="page-title">PERFORMANCE_STATUS</div>
          <div className="page-sub">TODAY'S CODING ACTIVITY · {new Date().toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}</div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4">
        <div className="stat-card" onClick={() => onNavigate('timer')}>
          <div className="stat-label">TOTAL EFFORT</div>
          <div className="stat-value">4.5 <span>HRS</span></div>
          <div className="stat-delta">↑ +1.2 VS YESTERDAY</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('tasks')}>
          <div className="stat-label">ACTIVE MISSIONS</div>
          <div className="stat-value">3 <span>/ 8</span></div>
          <div className="stat-delta down">↓ 2 OVERDUE</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('git')}>
          <div className="stat-label">COMMITS TODAY</div>
          <div className="stat-value">7 <span>SYNCED</span></div>
          <div className="stat-delta">↑ +3 VS YESTERDAY</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('git')}>
          <div className="stat-label">LINES CHANGED</div>
          <div className="stat-value">342 <span>LOC</span></div>
          <div className="stat-delta">+289 · -53</div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid-3-2">
        {/* Activity Feed */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">⬡ LIVE ACTIVITY FEED</div>
            <button className="panel-action">CLEAR</button>
          </div>
          <div>
            {[
              { time: '06:31', type: 'modified', label: 'MODIFIED', file: 'src/main/ipc/gitHandler.ts' },
              { time: '06:29', type: 'commit',   label: 'COMMIT',   file: 'feat: add IPC handlers for git' },
              { time: '06:22', type: 'added',    label: 'CREATED',  file: 'src/main/ipc/fileWatcher.ts' },
              { time: '06:18', type: 'modified', label: 'MODIFIED', file: 'src/main/database/db.ts' },
              { time: '06:11', type: 'deleted',  label: 'DELETED',  file: 'src/renderer/assets/electron.svg' },
              { time: '06:05', type: 'modified', label: 'MODIFIED', file: 'vite.config.ts' },
              { time: '05:58', type: 'added',    label: 'CREATED',  file: 'src/preload/index.ts' },
              { time: '05:44', type: 'commit',   label: 'COMMIT',   file: 'chore: scaffold project structure' },
            ].map((row, i) => (
              <div key={i} className="log-row">
                <span className="log-time">{row.time}</span>
                <span className={`log-${row.type}`}>{row.label}</span>
                <span className="log-file">{row.file}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Heatmap */}
          <div className="panel" style={{ marginBottom: '12px' }}>
            <div className="panel-header">
              <div className="panel-title">◈ HOURLY ACTIVITY</div>
            </div>
            <div className="heatmap">
              {heatData.map((v, i) => (
                <div key={i} className={`heat-cell${v > 0 ? ` h${v}` : ''}`} />
              ))}
            </div>
            <div className="heatmap-labels">
              <span className="heat-label">12AM</span>
              <span className="heat-label">6AM</span>
              <span className="heat-label">12PM</span>
              <span className="heat-label">6PM</span>
            </div>
          </div>

          {/* Quick Tasks */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">▸ QUICK TASKS</div>
              <button className="panel-action" onClick={() => onNavigate('tasks')}>ALL →</button>
            </div>
            {[
              { text: 'Set up Electron scaffold',   done: true,  tag: 'DONE',  tagClass: 'tag-green' },
              { text: 'Configure vite.config.ts',   done: true,  tag: 'DONE',  tagClass: 'tag-green' },
              { text: 'Build file watcher UI',       done: false, tag: 'TODAY', tagClass: 'tag-yellow' },
              { text: 'Git analytics dashboard',     done: false, tag: 'DUE',   tagClass: 'tag-red' },
            ].map((t, i) => (
              <div key={i} className="task-item">
                <div className={`task-check${t.done ? ' done' : ''}`} />
                <div className={`task-text${t.done ? ' done' : ''}`}>{t.text}</div>
                <span className={`tag ${t.tagClass}`}>{t.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
