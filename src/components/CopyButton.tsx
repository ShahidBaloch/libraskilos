/** @jsxImportSource preact */
import { useState, useRef } from 'preact/hooks';

export default function CopyButton({ text }: { text: string | null }) {
  const [done, setDone] = useState(false);
  const t = useRef<number>();
  const copy = async () => {
    if (!text) return;
    try { await navigator.clipboard.writeText(text); setDone(true); clearTimeout(t.current); t.current = window.setTimeout(() => setDone(false), 1500); } catch { /* blocked */ }
  };
  return (
    <>
      <button type="button" class="cv-copy" onClick={copy} disabled={!text}>{done ? '¡Copiado!' : 'Copiar'}</button>
      <span class="sr-only" role="status">{done ? 'Resultado copiado al portapapeles' : ''}</span>
    </>
  );
}
