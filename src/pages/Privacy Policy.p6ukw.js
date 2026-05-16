import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section'],
    '#box1': ['mithron-policy'],
    '#box2': ['mithron-policy'],
    '#box3': ['mithron-policy'],
    '#text3': ['mithron-page-title'],
    '#text4': ['mithron-copy'],
    '#text5': ['mithron-copy'],
    '#text6': ['mithron-copy'],
    '#text7': ['mithron-copy'],
    '#text8': ['mithron-copy'],
    '#text9': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#box1', '#box2', '#box3']);
});
