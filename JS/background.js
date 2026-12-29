/* =========================================================
   BACKGROUND — HERO MOUSE PARALLAX & DRIFTING MENU ICONS
   ========================================================= */
window.VelvetCafe = window.VelvetCafe || {};

(function (VC) {
  'use strict';

  const BG_PRODUCT_SVGS = {
    cup: `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M14 24h30l-3 22a11 11 0 0 1-11 10h-2a11 11 0 0 1-11-10l-3-22z" fill="#C68B59" opacity="0.75"/>
      <path d="M43 29h6a6 6 0 0 1 0 12h-7" fill="none" stroke="#9C663B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M22 17c-2-5 3-7 1-12M31 15c-2-5 3-7 1-12" fill="none" stroke="#C68B59" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    bean: `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="32" rx="18" ry="25" transform="rotate(-26 32 32)" fill="#8C5A3C" opacity="0.8"/>
      <path d="M23 11c7 14-5 27 9 42" fill="none" stroke="#FAF6F0" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    croissant: `<svg viewBox="0 0 72 54" width="100%" height="100%">
      <path d="M10 38c8-20 20-26 26-26s18 6 26 26c3 7-6 11-13 7-5-3-9-4-13-4s-8 1-13 4c-7 4-16 0-13-7z" fill="#D99B58" opacity="0.8"/>
      <path d="M26 14c-3 9-3 18 0 26M46 14c3 9 3 18 0 26" fill="none" stroke="#9C663B" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    iced: `<svg viewBox="0 0 64 72" width="100%" height="100%">
      <path d="M36 6L30 60" stroke="#C68B59" stroke-width="4" stroke-linecap="round"/>
      <path d="M16 22h32l-4 40a6 6 0 0 1-6 5H26a6 6 0 0 1-6-5l-4-40z" fill="#A5C39F" opacity="0.78"/>
      <rect x="23" y="31" width="9" height="9" rx="2" fill="#FFFDF9" opacity="0.65" transform="rotate(-10 27 35)"/>
      <rect x="34" y="39" width="9" height="9" rx="2" fill="#FFFDF9" opacity="0.65" transform="rotate(14 38 43)"/>
    </svg>`,
    leaf: `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M14 50C14 24 32 12 52 12c0 22-14 38-38 38z" fill="#7EA172" opacity="0.78"/>
      <path d="M14 50L44 20" fill="none" stroke="#FAF6F0" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    muffin: `<svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M17 34l5 22h20l5-22z" fill="#D5B292" opacity="0.8"/>
      <path d="M12 34c0-14 9-22 20-22s20 8 20 22c-6 4-34 4-40 0z" fill="#7A4C3A" opacity="0.8"/>
      <circle cx="25" cy="24" r="2.8" fill="#3D2C2E"/>
      <circle cx="38" cy="22" r="2.8" fill="#3D2C2E"/>
    </svg>`,
    cake: `<svg viewBox="0 0 68 58" width="100%" height="100%">
      <polygon points="10,26 44,12 58,24 58,46 10,48" fill="#E6C9A8" opacity="0.82"/>
      <polygon points="10,26 44,12 58,24 10,30" fill="#9D7BB5" opacity="0.78"/>
      <circle cx="36" cy="18" r="4.5" fill="#63417A" opacity="0.85"/>
    </svg>`,
  };

  function renderIconLayer(container, icons) {
    if (!container) return;
    container.innerHTML = icons
      .map(
        (it, i) => `
        <div class="menu-bg-icon" style="
          top:${it.top}; left:${it.left};
          width:${it.size}px; height:${it.size}px;
          --op:${it.op}; --dur:${it.dur}s; --delay:-${(i * 2.1).toFixed(1)}s;
          --dx:${it.dx}px; --dy:${it.dy}px;
          --dx2:${(-it.dx * 0.7).toFixed(1)}px; --dy2:${(-it.dy * 0.6).toFixed(1)}px;
          --r0:${i % 2 ? -12 : 10}deg; --r1:${i % 2 ? 14 : -12}deg; --r2:${i % 2 ? -8 : 14}deg;
        ">${BG_PRODUCT_SVGS[it.type]}</div>`
      )
      .join('');
  }

  VC.background = {
    init() {
      const heroSection = document.getElementById('hero');
      const floaters = document.querySelectorAll('.floater');
      const heroOrderBtn = document.getElementById('hero-order-btn');

      if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
          const rect = heroSection.getBoundingClientRect();
          const cx = rect.width / 2;
          const cy = rect.height / 2;
          const dx = e.clientX - rect.left - cx;
          const dy = e.clientY - rect.top - cy;

          floaters.forEach((el, idx) => {
            const depth = parseFloat(el.dataset.depth) || 0.05;
            const dir = idx % 2 === 0 ? 1 : -1;
            const tilt = (dx / cx) * 8 * dir;
            el.style.transform = `translate3d(${dx * depth * dir}px, ${dy * depth * dir}px, 0) rotate(${tilt}deg)`;
          });
        });

        heroSection.addEventListener('mouseleave', () => {
          floaters.forEach((el) => {
            el.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
          });
        });
      }

      if (heroOrderBtn) {
        heroOrderBtn.addEventListener('click', () => {
          document.getElementById('order-studio').scrollIntoView({ behavior: 'smooth' });
        });
      }

      renderIconLayer(document.getElementById('studio-bg-floaters'), [
        { type: 'cup', top: '4%', left: '2%', size: 64, op: 0.22, dur: 17, dx: 30, dy: -26 },
        { type: 'bean', top: '16%', left: '93%', size: 48, op: 0.2, dur: 15, dx: -28, dy: 30 },
        { type: 'croissant', top: '28%', left: '1%', size: 70, op: 0.22, dur: 20, dx: 26, dy: 32 },
        { type: 'leaf', top: '36%', left: '65%', size: 54, op: 0.2, dur: 16, dx: -24, dy: -28 },
        { type: 'iced', top: '52%', left: '94%', size: 62, op: 0.22, dur: 19, dx: -30, dy: -24 },
        { type: 'muffin', top: '66%', left: '2%', size: 60, op: 0.2, dur: 18, dx: 32, dy: -28 },
        { type: 'bean', top: '78%', left: '66%', size: 44, op: 0.22, dur: 14, dx: 22, dy: 26 },
        { type: 'cake', top: '86%', left: '92%', size: 64, op: 0.2, dur: 21, dx: -26, dy: -30 },
        { type: 'cup', top: '90%', left: '18%', size: 58, op: 0.18, dur: 17, dx: 28, dy: -24 },
        { type: 'leaf', top: '8%', left: '62%', size: 50, op: 0.18, dur: 16, dx: -20, dy: 28 },
      ]);

      renderIconLayer(document.getElementById('menu-inner-floaters'), [
        { type: 'bean', top: '6%', left: '88%', size: 42, op: 0.13, dur: 14, dx: -22, dy: 18 },
        { type: 'cup', top: '24%', left: '4%', size: 54, op: 0.11, dur: 18, dx: 24, dy: -20 },
        { type: 'croissant', top: '48%', left: '48%', size: 62, op: 0.1, dur: 22, dx: -26, dy: 22 },
        { type: 'leaf', top: '72%', left: '90%', size: 48, op: 0.12, dur: 16, dx: -20, dy: -24 },
        { type: 'iced', top: '84%', left: '12%', size: 52, op: 0.11, dur: 19, dx: 26, dy: -18 },
        { type: 'muffin', top: '14%', left: '44%', size: 46, op: 0.1, dur: 17, dx: 20, dy: 22 },
      ]);
    },
  };
})(window.VelvetCafe);