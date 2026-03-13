import React, { useState } from 'react'

const notes = [
  { title: 'Phase 4 - File Tracking Notes', project: 'devzen', date: 'Updated today', tag: 'devzen', tagClass: 'tag-red',    active: true  },
  { title: 'Electron IPC Architecture',     project: 'devzen', date: 'Mar 10',        tag: 'arch',   tagClass: 'tag-blue',   active: false },
  { title: 'Project Setup Log',             project: 'devzen', date: 'Mar 8',         tag: 'log',    tagClass: 'tag-yellow', active: false },
]

const defaultContent = `## Phase 4 Notes
- chokidar watches file changes
- IPC bridge connects main ↔ renderer
- SQLite stores all file events
- getDb() must be called after initDb()
- fileWatcher.ts handles folder selection`

const Documents: React.FC = () => {
  const [activeNote, setActiveNote] = useState(0)
  const [content, setContent] = useState(defaultContent)

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">DEV_NOTES</div>
          <div className="page-sub">PERSONAL DOCUMENTATION & LOGS</div>
        </div>
        <button className="btn">⊕ NEW NOTE</button>
      </div>

      <div className="grid-2">
        {/* Note list */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">▸ NOTE FILES</div>
          </div>
          {notes.map((n, i) => (
            <div
              key={i}
              className="commit-item"
              onClick={() => setActiveNote(i)}
              style={{ background: activeNote === i ? '#151515' : undefined }}
            >
              <span style={{ color: i === 0 ? 'var(--red)' : 'var(--text-dim)', fontSize: '16px', flexShrink: 0 }}>▪</span>
              <div style={{ flex: 1 }}>
                <div className="commit-msg">{n.title}</div>
                <div className="commit-sub">{n.project} · {n.date}</div>
              </div>
              <span className={`tag ${n.tagClass}`}>{n.tag}</span>
            </div>
          ))}
        </div>

        {/* Editor */}
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">◈ {notes[activeNote].title.toUpperCase()}</div>
            <button className="panel-action">SAVE ⊕</button>
          </div>
          <textarea
            className="note-editor"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ minHeight: '240px' }}
          />
        </div>
      </div>
    </div>
  )
}

export default Documents
