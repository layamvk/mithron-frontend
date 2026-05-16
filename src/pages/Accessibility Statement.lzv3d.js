import { applyClassMap, bindRevealMotion } from 'public/mithronUi';

$w.onReady(function () {
  applyClassMap($w, {
    '#page1': ['mithron-page'],
    '#section4': ['mithron-section'],
    '#section5': ['mithron-section'],
    '#section6': ['mithron-section'],
    '#section7': ['mithron-section'],
    '#section8': ['mithron-section'],
    '#section9': ['mithron-section'],
    '#section10': ['mithron-section'],
    '#box1': ['mithron-policy'],
    '#box2': ['mithron-policy'],
    '#box3': ['mithron-policy'],
    '#box4': ['mithron-policy'],
    '#box5': ['mithron-policy'],
    '#box6': ['mithron-policy'],
    '#text3': ['mithron-page-title'],
    '#text4': ['mithron-copy'],
    '#text5': ['mithron-copy'],
    '#text6': ['mithron-copy'],
    '#text7': ['mithron-copy'],
    '#text8': ['mithron-copy'],
    '#text9': ['mithron-copy'],
    '#text10': ['mithron-copy'],
    '#text11': ['mithron-copy'],
    '#text12': ['mithron-copy'],
    '#text13': ['mithron-copy'],
    '#text14': ['mithron-copy'],
    '#text15': ['mithron-copy'],
    '#text16': ['mithron-copy'],
  });

  bindRevealMotion($w, ['#section4', '#section5', '#section6', '#section7', '#section8']);
});
