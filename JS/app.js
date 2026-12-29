/* =========================================================
   APP — CONNECTS & INITIALIZES ALL MODULES
   ========================================================= */
(function (VC) {
  'use strict';

  function boot() {
    VC.background.init();
    VC.billing.init();
    VC.banners.init();
    VC.feedback.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.VelvetCafe);