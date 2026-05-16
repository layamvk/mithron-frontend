import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-commerce-shell'],
    '#976561': ['mithron-commerce-widget'],
    '#976562': ['mithron-commerce-widget'],
    '#976563': ['mithron-commerce-widget'],
    '#976564': ['mithron-commerce-widget'],
    '#976565': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#976561', '#976562']);
});
