import {continueRender, delayRender, staticFile} from 'remotion';

export const FONT_FAMILY = 'Vazirmatn, system-ui, sans-serif';

let loaded: Promise<void> | null = null;

/**
 * Vazirmatn is vendored into public/fonts so a render never depends on
 * reaching fonts.gstatic.com. One variable file per subset covers every weight.
 */
export const loadFonts = () => {
  if (loaded) return loaded;
  const handle = delayRender('Loading Vazirmatn');
  loaded = (async () => {
    const faces = [
      new FontFace('Vazirmatn', `url(${staticFile('fonts/Vazirmatn-arabic.woff2')}) format('woff2')`, {
        weight: '100 900',
        unicodeRange: 'U+0600-06FF, U+0750-077F, U+200C-200E, U+2010-2011, U+FB50-FDFF, U+FE70-FEFC',
      }),
      new FontFace('Vazirmatn', `url(${staticFile('fonts/Vazirmatn-latin.woff2')}) format('woff2')`, {
        weight: '100 900',
      }),
    ];
    await Promise.all(
      faces.map(async (face) => {
        const f = await face.load();
        document.fonts.add(f);
      })
    );
    await document.fonts.ready;
  })()
    .catch(() => undefined)
    .finally(() => continueRender(handle));
  return loaded;
};
