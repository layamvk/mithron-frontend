import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-hero', 'mithron-cinematic'],
    '#section5': ['mithron-section'],
    '#box1': ['mithron-panel', 'mithron-hud-line'],
    '#box2': ['mithron-product-card'],
    '#repeater1': ['mithron-panel'],
    '#imageX1': ['mithron-image-frame'],
    '#button1': ['mithron-cta'],
    '#text4': ['mithron-page-title'],
    '#text3': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#section5', '#box1', '#box2', '#repeater1']);
});
