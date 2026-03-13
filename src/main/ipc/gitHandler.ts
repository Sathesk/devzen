import { ipcMain } from 'electron'
import simpleGit from 'simple-git'
import { getDb } from '../database/db'

export function registerGitHandlers() {
  ipcMain.handle('get-commits', async (event, repoPath: string) => {
    try {
      const git = simpleGit(repoPath)
      const isRepo = await git.checkIsRepo()
      if (!isRepo) return { error: 'Not a Git repository' }

      const log = await git.log({ maxCount: 50 })
      const commits = log.all.map(c => ({
        hash: c.hash,
        message: c.message,
        author: c.author_name,
        date: c.date,
      }))

      // Save to DB
      const db = getDb()
      const insert = db.prepare(
        'INSERT OR IGNORE INTO commits (repo_path, hash, message, author, date) VALUES (?, ?, ?, ?, ?)'
      )
      for (const c of commits) {
        insert.run(repoPath, c.hash, c.message, c.author, c.date)
      }

      return { commits }
    } catch (err: any) {
      return { error: err.message }
    }
  })
}