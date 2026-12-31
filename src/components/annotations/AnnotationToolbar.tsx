import { useState } from 'react';
import type { Annotation, SvgMarkName } from '@/types';
import { SVG_MARK_NAMES, SVG_MARK_LABELS } from '@/features/annotations/svgMarks';

interface Props {
  onAdd: (a: Omit<Annotation, 'id' | 'x' | 'y'>) => void;
}

const EMOJI = ['✓', '✗', '⭐', '❤️', '⚠️', '📌', '📝', '🖊️', '❗', '❓'];

export function AnnotationToolbar({ onAdd }: Props) {
  const [tab, setTab] = useState<'svg' | 'text' | 'emoji'>('svg');
  const [text, setText] = useState('');
  const [color, setColor] = useState('#e11d48');

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex gap-2 text-sm">
        {(['svg', 'text', 'emoji'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded px-2 py-1 ${tab === t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            {t === 'svg' ? 'Marks' : t === 'text' ? 'Text' : 'Emoji'}
          </button>
        ))}
      </div>

      {tab === 'svg' && (
        <>
          <div className="mb-2 flex flex-wrap gap-1">
            {SVG_MARK_NAMES.map((m: SvgMarkName) => (
              <button
                key={m}
                onClick={() => onAdd({ kind: 'svg', mark: m, color, strokeWidth: 0.06, size: 0.08 } as any)}
                className="rounded border border-slate-300 px-2 py-1 text-xs hover:bg-slate-100"
                title={SVG_MARK_LABELS[m]}
              >
                {SVG_MARK_LABELS[m]}
              </button>
            ))}
          </div>
          <ColorPicker value={color} onChange={setColor} />
        </>
      )}

      {tab === 'text' && (
        <>
          <div className="mb-2 flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Text to add"
              className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm"
            />
            <button
              onClick={() => {
                if (!text.trim()) return;
                onAdd({ kind: 'text', text: text.trim(), color, size: 0.05 } as any);
                setText('');
              }}
              className="rounded bg-slate-900 px-3 py-1 text-sm text-white"
            >
              Add
            </button>
          </div>
          <ColorPicker value={color} onChange={setColor} />
        </>
      )}

      {tab === 'emoji' && (
        <div className="flex flex-wrap gap-1">
          {EMOJI.map((e) => (
            <button
              key={e}
              onClick={() => onAdd({ kind: 'emoji', emoji: e, size: 0.06 } as any)}
              className="rounded border border-slate-300 px-2 py-1 text-lg hover:bg-slate-100"
            >
              {e}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ColorPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const swatches = ['#e11d48', '#111827', '#2563eb', '#16a34a', '#d97706'];
  return (
    <div className="flex gap-1">
      {swatches.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={`h-6 w-6 rounded-full border ${value === c ? 'ring-2 ring-offset-1 ring-slate-900' : ''}`}
          style={{ background: c }}
        />
      ))}
    </div>
  );
}
