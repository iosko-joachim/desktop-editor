<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import Quill from 'quill';
  import 'quill/dist/quill.snow.css';

  let editorContainer: HTMLDivElement;
  let quill: Quill | null = null;

  let content = $state('');

  const toolbarOptions = [
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'header': [1, 2, 3, false] }],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    ['clean']
  ];

  onMount(() => {
    quill = new Quill(editorContainer, {
      theme: 'snow',
      modules: {
        toolbar: toolbarOptions
      },
      placeholder: 'Start typing...'
    });

    quill.on('text-change', () => {
      if (quill) {
        content = quill.root.innerHTML;
      }
    });
  });

  onDestroy(() => {
    quill = null;
  });

  export function getContent(): string {
    return content;
  }

  export function setContent(html: string): void {
    if (quill) {
      quill.root.innerHTML = html;
      content = html;
    }
  }

  export function clear(): void {
    if (quill) {
      quill.setText('');
      content = '';
    }
  }
</script>

<div class="editor-wrapper">
  <div bind:this={editorContainer} class="editor-container"></div>
</div>

<style>
  .editor-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;
    border: 1px solid #ccc;
    border-radius: 4px;
    overflow: hidden;
  }

  .editor-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: white;
  }

  :global(.ql-toolbar) {
    border: none !important;
    border-bottom: 1px solid #ccc !important;
    background: #f8f9fa;
    flex-shrink: 0;
  }

  :global(.ql-container) {
    border: none !important;
    font-size: 16px;
    flex: 1;
    overflow-y: auto;
  }

  :global(.ql-editor) {
    min-height: 100%;
  }
</style>
