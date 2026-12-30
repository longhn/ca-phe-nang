import { doc, ghi } from './kho.js';

export function nutNenToi(nut) {
  const he = matchMedia('(prefers-color-scheme: dark)');
  const dat = (toi) => {
    document.documentElement.dataset.nen = toi ? 'toi' : 'sang';
    nut.setAttribute('aria-pressed', toi);
  };
  dat(doc('nen-toi', he.matches));
  nut.addEventListener('click', () => {
    const toi = document.documentElement.dataset.nen !== 'toi';
    dat(toi);
    ghi('nen-toi', toi);
  });
}
