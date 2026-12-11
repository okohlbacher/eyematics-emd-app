import { useEffect, useMemo, useState } from 'react';

/**
 * AT-M-015: rendered width (px) of the widest of `texts` at `fontSize` px in the page font, measured like Recharts
 * measures tick labels (an off-screen span in <body>). Used to size a category y-axis so that every label fits on one
 * line (Recharts word-wraps a tick label wider than the axis). 0 where there is no layout (SSR, jsdom).
 */
function maxTextWidthPx(texts: readonly string[], fontSize: number): number {
  if (typeof document === 'undefined' || texts.length === 0) return 0;
  const span = document.createElement('span');
  span.setAttribute('aria-hidden', 'true');
  Object.assign(span.style, {
    position: 'absolute',
    top: '-20000px',
    left: '0',
    padding: '0',
    margin: '0',
    border: 'none',
    whiteSpace: 'pre',
    fontSize: `${fontSize}px`,
  });
  document.body.appendChild(span);
  let max = 0;
  for (const text of texts) {
    span.textContent = text;
    max = Math.max(max, span.getBoundingClientRect().width);
  }
  span.remove();
  return Math.ceil(max);
}

/**
 * `maxTextWidthPx` as a hook, measured again once web fonts have loaded (the page font is a web font; a measurement
 * in the fallback font could be too narrow).
 */
export function useMaxTextWidthPx(texts: readonly string[], fontSize: number): number {
  const [fontLoads, setFontLoads] = useState(0);
  useEffect(() => {
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    if (!fonts) return undefined;
    let live = true;
    const remeasure = () => {
      if (live) setFontLoads((n) => n + 1);
    };
    void fonts.ready.then(remeasure);
    fonts.addEventListener('loadingdone', remeasure);
    return () => {
      live = false;
      fonts.removeEventListener('loadingdone', remeasure);
    };
  }, []);
  const key = texts.join('\n');
  return useMemo(
    () => (fontLoads >= 0 ? maxTextWidthPx(key === '' ? [] : key.split('\n'), fontSize) : 0),
    [key, fontSize, fontLoads],
  );
}
