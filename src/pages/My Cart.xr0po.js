import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-commerce-shell'],
    '#shoppingCart1': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#shoppingCart1']);
});
