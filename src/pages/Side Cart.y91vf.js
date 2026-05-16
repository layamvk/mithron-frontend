import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#lightbox1': ['mithron-page'],
    '#sideCart1': ['mithron-commerce-widget'],
    '#sideCartLightboxController1': ['mithron-commerce-shell'],
  });

  bindRevealMotion($w, ['#lightbox1', '#sideCart1']);
});
