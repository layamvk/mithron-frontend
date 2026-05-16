import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#lightbox1': ['mithron-page'],
    '#searchSuggestionsLightbox1': ['mithron-commerce-widget'],
    '#imageX18': ['mithron-image-frame'],
  });

  bindRevealMotion($w, ['#lightbox1', '#searchSuggestionsLightbox1', '#imageX18']);
});
