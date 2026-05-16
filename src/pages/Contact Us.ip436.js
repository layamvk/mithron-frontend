import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section', 'mithron-cinematic'],
    '#section5': ['mithron-section'],
    '#box4': ['mithron-panel'],
    '#box3': ['mithron-panel'],
    '#box2': ['mithron-card'],
    '#box1': ['mithron-card'],
    '#form1': ['mithron-form-shell'],
    '#imageX1': ['mithron-image-frame'],
    '#googleMaps1': ['mithron-commerce-widget'],
    '#text6': ['mithron-page-title'],
    '#text5': ['mithron-copy'],
    '#text4': ['mithron-copy'],
    '#text3': ['mithron-kicker'],
  });

  bindRevealMotion($w, ['#section4', '#section5', '#box4', '#form1', '#googleMaps1']);
});
