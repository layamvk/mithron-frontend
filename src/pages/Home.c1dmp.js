// // This code should be placed in masterPage.js to show a preloader on all pages
// // Make sure you have a Box (or Strip) with the ID #preloaderBox on your master page
// // Inside #preloaderBox, add an animated element (e.g., an image, vector art, or animation) with the ID #loaderAnimation

// $w.onReady(function () {
//     // Show the preloader box immediately
//     $w('#preloaderBox').show();
//     $w('#loaderAnimation').show();

//     // Wait for all page elements to finish loading
//     // Use setTimeout to ensure the animation is visible for at least a short time (e.g., 800ms)
//     setTimeout(function() {
//         // Hide the preloader and animation
//         $w('#preloaderBox').hide('fade', {duration: 400});
//         $w('#loaderAnimation').hide('fade', {duration: 400});
//     }, 800);
// });