// littlemonsters.app: the two app stores, for every page (tracker ip6, 15 Dec 2026).
//
// ONE SWITCH: APP_STORE below.
//   Empty  = there is no iPhone app yet. Every page acts exactly as before: the Google Play badge only,
//            and iPhones get "Not on iPhone yet".
//   Filled = the app's App Store page (https://apps.apple.com/app/id…). Every page then shows the
//            App Store badge too, and iPhones are sent to the App Store.
// Before switching it on, /assets/app-store-badge.svg must be Apple's OFFICIAL black badge
// (developer.apple.com/app-store/marketing/guidelines, "Download on the App Store"), never redrawn.
//
// The stores' rules, followed here:
//   Apple: the App Store badge FIRST in a row of store badges, the black badge, at least 40 px tall,
//          clear space a quarter of its height, the credit line once where the legal notices are.
//   Google: the Google Play badge the same size or bigger than any other store's badge.
//   So: both at the same height, App Store first, a quarter-height gap between them.
// Phones see only their own store (iPhone: App Store, Android: Google Play); computers and other
// phones see both.
(function(){
  var APP_STORE = '';

  var PLAY = 'https://play.google.com/store/apps/details?id=app.littlemonsters.mobile';
  var ua = navigator.userAgent || '';
  var iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var on = !!APP_STORE;
  var showApple = on && !android, showPlay = !(on && iphone);
  var TM_APPLE = 'Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.';
  var TM_GOOGLE = 'Google Play and the Google Play logo are trademarks of Google LLC.';

  function one(href, label, src, h){
    return '<a href="' + href + '" aria-label="' + label + '" style="display:block;line-height:0;flex-shrink:0">'
      + '<img src="' + src + '" alt="' + label + '" style="display:block;height:' + h + 'px;width:auto"></a>';
  }
  // the badges for this visitor, h px tall (no wrapper: put them in a row with gap(h) between)
  function badges(h){
    return (showApple ? one(APP_STORE, 'Download on the App Store', '/assets/app-store-badge.svg', h) : '')
      + (showPlay ? one(PLAY, 'Get it on Google Play', '/assets/google-play-badge.svg', h) : '');
  }
  // the same in a centred row
  function row(h, style){
    return '<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:' + gap(h) + 'px;' + (style || '') + '">' + badges(h) + '</div>';
  }
  function gap(h){ return Math.round(h / 4) }
  // the trademark lines for the badges this visitor sees
  function tm(){ return (showApple ? TM_APPLE : '') + (showApple && showPlay ? ' ' : '') + (showPlay ? TM_GOOGLE : '') }

  window.LMStores = {
    on: on,                       // is there an iPhone app?
    iphone: iphone, android: android,
    noApp: iphone && !on,         // an iPhone, and no iPhone app yet
    PLAY: PLAY, APP_STORE: APP_STORE,
    store: on && iphone ? APP_STORE : PLAY, // "Get the app" for this visitor
    badges: badges, row: row, gap: gap, tm: tm
  };
})();
