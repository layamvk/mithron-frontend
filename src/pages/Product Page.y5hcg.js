import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section5': ['mithron-section', 'mithron-commerce-shell'],
    '#section4': ['mithron-section'],
    '#sliderGallery1': ['mithron-commerce-widget', 'mithron-media'],
    '#reviews1': ['mithron-commerce-widget'],
    '#rating1': ['mithron-nav-action'],
    '#ratingList1': ['mithron-commerce-widget'],
  });

  bindRevealMotion($w, ['#section5', '#section4', '#sliderGallery1', '#reviews1']);
});
