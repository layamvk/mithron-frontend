import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section22': ['mithron-section', 'mithron-commerce-shell'],
    '#searchResults1': ['mithron-commerce-widget'],
    '#abcd87FeC51F4538848D2902A2F50D2D1': ['mithron-panel'],
    '#text50': ['mithron-heading'],
  });

  bindRevealMotion($w, ['#section22', '#searchResults1']);
});
