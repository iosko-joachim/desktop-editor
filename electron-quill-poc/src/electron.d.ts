interface ElectronAPI {
  onFileNew: (callback: () => void) => void
  onFileOpened: (callback: (content: string) => void) => void
  onSaveRequest: (callback: () => void) => void
  onSaveAsRequest: (callback: () => void) => void
  saveFile: (content: string, saveAs: boolean) => Promise<{ success: boolean; filePath?: string; error?: string }>
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

export {}
