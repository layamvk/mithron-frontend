import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-cinematic'],
    '#thankYouPage1': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#thankYouPage1']);
});
