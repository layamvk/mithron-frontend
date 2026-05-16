import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section'],
    '#box1': ['mithron-readable'],
    '#faqWidget1': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#box1', '#faqWidget1']);
});
