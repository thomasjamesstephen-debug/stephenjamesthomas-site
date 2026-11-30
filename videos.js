/* ============================================================
   videos.js - hero video kickoff
   ------------------------------------------------------------
   Tile previews are animated WebPs now (no video decoder needed),
   so this only manages the single hero reel:
     - Ensures muted + playsinline so autoplay is allowed
     - Calls .play() and retries on user gesture if blocked
   ============================================================ */
(function () {
  'use strict';

  function boot() {
    var v = document.querySelector('video.hero-video');
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    var tryPlay = function () {
      if (!v.paused) return;
      var p; try { p = v.play(); } catch (e) { return; }
      if (p && typeof p.catch === 'function') p.catch(function () { /* ignore */ });
    };
    tryPlay();

    // Retry on first user gesture in case browser blocked the initial play.
    var nudged = false;
    function nudge() {
      if (nudged) return; nudged = true;
      tryPlay();
      ['click','touchstart','scroll','keydown','mousemove','wheel'].forEach(function (ev) {
        window.removeEventListener(ev, nudge, true);
      });
    }
    ['click','touchstart','scroll','keydown','mousemove','wheel'].forEach(function (ev) {
      window.addEventListener(ev, nudge, { capture: true, passive: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
