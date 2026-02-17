<script lang="ts">
  import QuillEditor from './lib/QuillEditor.svelte';
  import { open, save } from '@tauri-apps/plugin-dialog';
  import { readTextFile, writeTextFile } from '@tauri-apps/plugin-fs';

  let editor: QuillEditor;
  let currentFilePath: string | null = null;
  let menuOpen = $state<string | null>(null);

  async function newFile() {
    currentFilePath = null;
    editor.clear();
    closeMenu();
  }

  async function openFile() {
    closeMenu();
    const filePath = await open({
      multiple: false,
      filters: [
        { name: 'HTML Files', extensions: ['html', 'htm'] },
        { name: 'Text Files', extensions: ['txt'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (filePath && typeof filePath === 'string') {
      const content = await readTextFile(filePath);
      editor.setContent(content);
      currentFilePath = filePath;
    }
  }

  async function saveFile() {
    closeMenu();
    if (currentFilePath) {
      await writeTextFile(currentFilePath, editor.getContent());
    } else {
      await saveFileAs();
    }
  }

  async function saveFileAs() {
    closeMenu();
    const filePath = await save({
      filters: [
        { name: 'HTML Files', extensions: ['html'] },
        { name: 'Text Files', extensions: ['txt'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (filePath) {
      await writeTextFile(filePath, editor.getContent());
      currentFilePath = filePath;
    }
  }

  function toggleMenu(menu: string) {
    menuOpen = menuOpen === menu ? null : menu;
  }

  function closeMenu() {
    menuOpen = null;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey) {
      if (event.key === 'n') {
        event.preventDefault();
        newFile();
      } else if (event.key === 'o') {
        event.preventDefault();
        openFile();
      } else if (event.key === 's') {
        event.preventDefault();
        if (event.shiftKey) {
          saveFileAs();
        } else {
          saveFile();
        }
      }
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_noninteractive_element_interactions -->
<div class="app-container" onclick={closeMenu} role="application">
  <nav class="menubar">
    <div class="menu-item">
      <button class="menu-button" onclick={(e) => { e.stopPropagation(); toggleMenu('file'); }}>
        File
      </button>
      {#if menuOpen === 'file'}
        <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
          <div class="menu-dropdown" onclick={(e) => e.stopPropagation()} role="menu">
          <button class="menu-option" onclick={newFile}>
            <span>New</span>
            <span class="shortcut">Ctrl+N</span>
          </button>
          <button class="menu-option" onclick={openFile}>
            <span>Open...</span>
            <span class="shortcut">Ctrl+O</span>
          </button>
          <div class="menu-separator"></div>
          <button class="menu-option" onclick={saveFile}>
            <span>Save</span>
            <span class="shortcut">Ctrl+S</span>
          </button>
          <button class="menu-option" onclick={saveFileAs}>
            <span>Save As...</span>
            <span class="shortcut">Ctrl+Shift+S</span>
          </button>
        </div>
      {/if}
    </div>
  </nav>

  <main>
    <QuillEditor bind:this={editor} />
  </main>
</div>

<style>
  .app-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .menubar {
    display: flex;
    background: #f0f0f0;
    border-bottom: 1px solid #ccc;
    padding: 0;
    flex-shrink: 0;
  }

  .menu-item {
    position: relative;
  }

  .menu-button {
    background: none;
    border: none;
    padding: 6px 12px;
    cursor: pointer;
    font-size: 14px;
    color: #333;
  }

  .menu-button:hover {
    background: #e0e0e0;
  }

  .menu-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    background: white;
    border: 1px solid #ccc;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    min-width: 200px;
    z-index: 1000;
  }

  .menu-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 8px 12px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
    text-align: left;
    color: #333;
  }

  .menu-option:hover {
    background: #e8f0fe;
  }

  .shortcut {
    color: #888;
    font-size: 12px;
    margin-left: 20px;
  }

  .menu-separator {
    height: 1px;
    background: #ccc;
    margin: 4px 0;
  }

  main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
</style>
