import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-commerce-shell'],
    '#categoryPage1': ['mithron-commerce-widget'],
    '#ratingList1': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#categoryPage1', '#ratingList1']);
});
