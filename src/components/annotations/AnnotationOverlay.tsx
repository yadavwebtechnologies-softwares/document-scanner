import type { Annotation } from '@/types';
import { svgMarkToDataUrl } from '@/features/annotations/svgMarks';

interface Props {
  annotations: Annotation[];
  width: number;
  height: number;
  onSelect?: (id: string) => void;
  onRemove?: (id: string) => void;
}

/**
 * Non-interactive preview layer. Shows annotations at their final position
 * over the processed master preview. Click a mark to select/remove.
 */
export function AnnotationOverlay({ annotations, width, height, onSelect, onRemove }: Props) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ width, height }}
      aria-hidden={annotations.length === 0}
    >
      {annotations.map((a) => {
        const left = `${a.x * 100}%`;
        const top = `${a.y * 100}%`;
        const size = `${a.size * 100}%`;
        return (
          <div
            key={a.id}
            className="pointer-events-auto absolute select-none"
            style={{
              left,
              top,
              transform: `translate(-50%, -50%) rotate(${a.rotation ?? 0}deg)`,
              opacity: a.opacity ?? 1,
              width: size,
              aspectRatio: '1 / 1',
              cursor: onSelect ? 'pointer' : 'default',
            }}
            onClick={() => onSelect?.(a.id)}
            onContextMenu={(e) => {
              if (onRemove) {
                e.preventDefault();
                onRemove(a.id);
              }
            }}
            title="Right-click to remove"
          >
            {a.kind === 'svg' && (
              <img
                src={svgMarkToDataUrl(a.mark, a.color)}
                alt=""
                className="h-full w-full"
                draggable={false}
              />
            )}
            {a.kind === 'emoji' && (
              <div className="flex h-full w-full items-center justify-center text-center leading-none"
                   style={{ fontSize: '80%' }}>
                {a.emoji}
              </div>
            )}
            {a.kind === 'text' && (
              <div
                className="flex h-full w-full items-center justify-center whitespace-nowrap font-bold"
                style={{ color: a.color, fontSize: '70%' }}
              >
                {a.text}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
