import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-hero', 'mithron-cinematic'],
    '#section5': ['mithron-section'],
    '#box1': ['mithron-panel', 'mithron-hud-line'],
    '#box2': ['mithron-panel'],
    '#box3': ['mithron-card'],
    '#imageX1': ['mithron-image-frame'],
    '#form1': ['mithron-form-shell'],
    '#text4': ['mithron-page-title'],
    '#text3': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#section5', '#box1', '#form1']);
});
