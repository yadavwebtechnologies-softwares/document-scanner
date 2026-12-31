import { useSessionStore } from '@/state/sessionStore';
import { AnnotationToolbar } from '@/components/annotations/AnnotationToolbar';

/**
 * Placeholder shell for the first drop. Camera/upload/review flow wires up
 * in the next drop, once the A4 detection engine and processing pipeline
 * land.
 */
export function HomePage() {
  const pages = useSessionStore((s) => s.pages);
  const reset = useSessionStore((s) => s.reset);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Document Scanner</h1>
        <p className="mt-1 text-sm text-slate-600">
          A4 auto-detection · Color / B&amp;W · Lossless A4 PDF
        </p>
      </header>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold">Session</h2>
        <p className="mb-4 text-sm text-slate-600">
          Pages in memory: <strong>{pages.length}</strong> · Nothing is stored anywhere.
        </p>
        <button
          onClick={reset}
          className="rounded bg-slate-900 px-4 py-2 text-sm text-white"
          disabled={pages.length === 0}
        >
          Reset session
        </button>
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-lg font-semibold">Annotation toolbar (preview)</h2>
        <AnnotationToolbar
          onAdd={(a) => {
            console.log('[annotation] add', a);
          }}
        />
      </section>
    </main>
  );
}
