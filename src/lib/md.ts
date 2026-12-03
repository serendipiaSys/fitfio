/** Mini-markdown para textos de site.ts: **negrita** y saltos de línea. Escapa HTML. */
export const md = (s: string) =>
  s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold">$1</strong>')
    .replace(/\n/g, '<br />');
