import { ipcMain, dialog } from 'electron'
import chokidar, { FSWatcher } from 'chokidar'
import { getDb } from '../database/db'

let watcher: FSWatcher | null = null

export function registerFileWatcherHandlers() {
  // Select a project folder
  ipcMain.handle('select-folder', async (event) => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
    })
    if (result.canceled || result.filePaths.length === 0) return null
    return result.filePaths[0]
  })

  // Start watching a folder
  ipcMain.handle('start-watching', async (event, folderPath: string) => {
    if (watcher) {
      await watcher.close()
      watcher = null
    }

    watcher = chokidar.watch(folderPath, {
      ignored: /(^|[\/\\])\..|(node_modules)/,
      persistent: true,
      ignoreInitial: true,
    })

    watcher
      .on('add', (filePath) => logFileEvent(folderPath, filePath, 'add'))
      .on('change', (filePath) => logFileEvent(folderPath, filePath, 'change'))
      .on('unlink', (filePath) => logFileEvent(folderPath, filePath, 'delete'))

    return { success: true, path: folderPath }
  })

  // Stop watching
  ipcMain.handle('stop-watching', async () => {
    if (watcher) {
      await watcher.close()
      watcher = null
    }
    return { success: true }
  })

  // Get file events from DB
  ipcMain.handle('get-file-events', async (event, repoPath: string) => {
    const db = getDb()
    const events = db.prepare(
      'SELECT * FROM file_events WHERE repo_path = ? ORDER BY timestamp DESC LIMIT 100'
    ).all(repoPath)
    return events
  })
}

function logFileEvent(repoPath: string, filePath: string, eventType: string) {
  try {
    const db = getDb()
    db.prepare(
      'INSERT INTO file_events (repo_path, file_path, event_type, timestamp) VALUES (?, ?, ?, ?)'
    ).run(repoPath, filePath, eventType, new Date().toISOString())
  } catch (err) {
    console.error('Error logging file event:', err)
  }
}