import type { StudioClass } from '../data/classes';

// Small hand-drawn style pottery silhouettes. Colours come from Kiln tokens so they
// follow light/dark mode and the seasonal override.
const shapes: Record<StudioClass['art'], string> = {
  bowl: 'M14 30 C14 46 26 54 40 54 C54 54 66 46 66 30 Z',
  vase: 'M33 12 H47 V18 C47 22 56 26 56 38 C56 50 50 56 40 56 C30 56 24 50 24 38 C24 26 33 22 33 18 Z',
  mug: 'M22 18 H52 V48 C52 53 48 56 43 56 H31 C26 56 22 53 22 48 Z M52 26 C62 26 62 42 52 42',
  plate: 'M10 40 C10 34 24 30 40 30 C56 30 70 34 70 40 C70 46 56 50 40 50 C24 50 10 46 10 40 Z',
  tile: 'M18 16 H62 V56 H18 Z',
  jar: 'M30 14 H50 V20 C58 22 62 30 62 40 C62 50 54 56 40 56 C26 56 18 50 18 40 C18 30 22 22 30 20 Z',
};

export function ClassArt({ art, label }: { art: StudioClass['art']; label?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      className="glaze-art"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <ellipse cx="40" cy="58" rx="28" ry="4" className="glaze-art__shadow" />
      <path d={shapes[art]} className="glaze-art__body" />
      {art === 'tile' ? <path d="M26 24 Q40 44 54 24 M26 46 Q40 30 54 46" className="glaze-art__detail" /> : null}
      {art === 'plate' ? <ellipse cx="40" cy="40" rx="16" ry="4" className="glaze-art__detail" /> : null}
      {art === 'bowl' || art === 'jar' || art === 'vase' ? (
        <path d="M24 38 Q40 44 56 38" className="glaze-art__detail" />
      ) : null}
    </svg>
  );
}
