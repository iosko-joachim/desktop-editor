import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  onFileNew: (callback: () => void) => {
    ipcRenderer.on('file-new', callback)
  },
  onFileOpened: (callback: (content: string) => void) => {
    ipcRenderer.on('file-opened', (_event, content) => callback(content))
  },
  onSaveRequest: (callback: () => void) => {
    ipcRenderer.on('file-save-request', callback)
  },
  onSaveAsRequest: (callback: () => void) => {
    ipcRenderer.on('file-save-as-request', callback)
  },
  saveFile: (content: string, saveAs: boolean) => {
    return ipcRenderer.invoke('save-file', content, saveAs)
  }
})
