import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  // Git handlers will be added here in Phase 3
  // File handlers will be added here in Phase 4
})