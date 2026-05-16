import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section'],
    '#section5': ['mithron-section'],
    '#text3': ['mithron-page-title'],
    '#text4': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#section5']);
});
