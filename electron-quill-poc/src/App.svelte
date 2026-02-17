<script lang="ts">
  import { onMount } from 'svelte';
  import QuillEditor from './lib/QuillEditor.svelte';
  import './electron.d.ts';

  let editor: QuillEditor;

  onMount(() => {
    if (window.electronAPI) {
      window.electronAPI.onFileNew(() => {
        editor?.clear();
      });

      window.electronAPI.onFileOpened((content: string) => {
        editor?.setContent(content);
      });

      window.electronAPI.onSaveRequest(() => {
        saveFile(false);
      });

      window.electronAPI.onSaveAsRequest(() => {
        saveFile(true);
      });
    }
  });

  async function saveFile(saveAs: boolean) {
    if (window.electronAPI) {
      const content = editor.getContent();
      await window.electronAPI.saveFile(content, saveAs);
    }
  }
</script>

<main>
  <QuillEditor bind:this={editor} />
</main>

<style>
  main {
    height: 100vh;
    display: flex;
    flex-direction: column;
    padding: 0;
    margin: 0;
  }
</style>
