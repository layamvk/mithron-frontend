import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-cinematic'],
    '#25Fe3F83003644719134817D5591D7371': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section4', '#25Fe3F83003644719134817D5591D7371']);
});
