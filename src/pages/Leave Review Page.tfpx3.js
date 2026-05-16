import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-commerce-shell'],
    '#d79273D8Cd93479F88184F485B1E0C841': ['mithron-commerce-widget'],
    '#text4': ['mithron-page-title'],
    '#text3': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#d79273D8Cd93479F88184F485B1E0C841']);
});
