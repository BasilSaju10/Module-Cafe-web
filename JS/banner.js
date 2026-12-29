/* =========================================================
   BANNERS — REALISTIC SVG ART, 3-COL MENU & 3D CUSTOMIZER
   ========================================================= */
window.VelvetCafe = window.VelvetCafe || {};

(function (VC) {
  'use strict';

  let productsGrid, categoryFiltersEl;
  let customizerTitle, customizerPrice, cupRotator, cupPreviewSvg, previewBadges, addCustomBtn;

  function buildRealisticIllustration(product, opts = {}) {
    const uid = opts.uid || product.id;
    const liquid = opts.liquid || product.liquidStrong;
    const crema = product.crema || '#F5EAE0';
    const showSteam = opts.showSteam !== undefined ? opts.showSteam : true;
    const isCustom = Boolean(opts.isCustom);

    const commonDefs = `
      <filter id="sh-${uid}" x="-25%" y="-25%" width="150%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
        <feOffset dx="0" dy="5" />
        <feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="blur-${uid}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <linearGradient id="table-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#D9C3AE" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#BDA087" stop-opacity="0.72"/>
      </linearGradient>
      <linearGradient id="ceramic-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E8DFD5"/><stop offset="28%" stop-color="#FFFFFF"/>
        <stop offset="68%" stop-color="#F7F1E9"/><stop offset="100%" stop-color="#D5C6B7"/>
      </linearGradient>
      <linearGradient id="plate-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E4D9CE"/><stop offset="35%" stop-color="#FFFDFB"/>
        <stop offset="75%" stop-color="#F3EAE0"/><stop offset="100%" stop-color="#CFC0B1"/>
      </linearGradient>
    `;

    const tabletop = isCustom
      ? ''
      : `<rect x="0" y="96" width="220" height="44" fill="url(#table-${uid})" />
         <line x1="0" y1="96" x2="220" y2="96" stroke="rgba(255,255,255,0.5)" stroke-width="1" />`;

    const wispySteam = showSteam
      ? `<g filter="url(#blur-${uid})">
           <path class="real-steam" d="M92 44 C86 33, 98 24, 91 12" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.75"/>
           <path class="real-steam s2" d="M110 40 C104 28, 117 20, 110 7" fill="none" stroke="#FFFFFF" stroke-width="5.2" stroke-linecap="round" opacity="0.8"/>
           <path class="real-steam s3" d="M128 44 C122 33, 134 24, 127 13" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity="0.7"/>
         </g>`
      : '';

    // SNACKS
    if (product.cupStyle === 'croissant') {
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <linearGradient id="crM-${uid}" x1="15%" y1="0%" x2="85%" y2="100%"><stop offset="0%" stop-color="#F5C983"/><stop offset="42%" stop-color="#D88E40"/><stop offset="82%" stop-color="#A65E22"/><stop offset="100%" stop-color="#7D4115"/></linearGradient>
          <linearGradient id="crD-${uid}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FCE0A8"/><stop offset="50%" stop-color="#DA9144"/><stop offset="100%" stop-color="#9A531C"/></linearGradient>
        </defs>${tabletop}${wispySteam}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="108" rx="74" ry="16" fill="url(#plate-${uid})" stroke="#DDD0C3" stroke-width="1.2"/>
          <ellipse cx="110" cy="106" rx="50" ry="9" fill="rgba(90,52,20,0.16)"/>
          <path d="M52 94 C44 82, 54 66, 72 62 C64 76, 66 90, 74 99 C62 103, 55 100, 52 94 Z" fill="url(#crM-${uid})"/>
          <path d="M168 94 C176 82, 166 66, 148 62 C156 76, 154 90, 146 99 C158 103, 165 100, 168 94 Z" fill="url(#crM-${uid})"/>
          <path d="M68 97 C62 76, 74 52, 92 48 C86 68, 86 88, 92 101 C80 103, 72 101, 68 97 Z" fill="url(#crD-${uid})" stroke="#8C4B1B" stroke-width="0.9"/>
          <path d="M152 97 C158 76, 146 52, 128 48 C134 68, 134 88, 128 101 C140 103, 148 101, 152 97 Z" fill="url(#crD-${uid})" stroke="#8C4B1B" stroke-width="0.9"/>
          <path d="M88 100 C82 72, 92 42, 110 40 C128 42, 138 72, 132 100 C120 105, 100 105, 88 100 Z" fill="url(#crD-${uid})" stroke="#8C4B1B" stroke-width="0.9"/>
          <path class="real-glaze" d="M98 52 C104 46, 116 46, 122 53 C114 55, 106 55, 98 52 Z" fill="#FFF3D6" opacity="0.72"/>
          <path class="real-glaze" d="M77 65 C81 59, 86 58, 88 64 C83 66, 80 67, 77 65 Z" fill="#FFF3D6" opacity="0.58"/>
          <path class="real-glaze" d="M143 65 C139 59, 134 58, 132 64 C137 66, 140 67, 143 65 Z" fill="#FFF3D6" opacity="0.58"/>
          <g class="real-crumb"><ellipse cx="64" cy="111" rx="3" ry="1.6" fill="#C97E36" transform="rotate(-15 64 111)"/><ellipse cx="156" cy="112" rx="2.6" ry="1.4" fill="#B56D2A" transform="rotate(20 156 112)"/><circle cx="144" cy="115" r="1.5" fill="#D99449"/></g>
        </g></svg>`;
    }

    if (product.cupStyle === 'muffin') {
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <radialGradient id="mfD-${uid}" cx="38%" cy="30%" r="65%"><stop offset="0%" stop-color="#8A5A42"/><stop offset="55%" stop-color="#563222"/><stop offset="100%" stop-color="#351C12"/></radialGradient>
          <linearGradient id="mfL-${uid}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#C9A887"/><stop offset="35%" stop-color="#EFE0CD"/><stop offset="70%" stop-color="#DEC5AA"/><stop offset="100%" stop-color="#B08A68"/></linearGradient>
        </defs>${tabletop}${wispySteam}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="110" rx="64" ry="14" fill="url(#plate-${uid})" stroke="#DDD0C3" stroke-width="1.2"/>
          <ellipse cx="110" cy="109" rx="34" ry="8" fill="rgba(50,28,18,0.22)"/>
          <path d="M76 74 L84 108 C94 113, 126 113, 136 108 L144 74 Z" fill="url(#mfL-${uid})"/>
          <path d="M84 74 L90 109 M94 74 L98 110 M105 74 L106 111 M116 74 L115 111 M127 74 L123 110 M136 74 L131 109" stroke="rgba(120,82,50,0.34)" stroke-width="1.4"/>
          <path d="M68 75 C64 50, 82 34, 110 34 C138 34, 156 50, 152 75 C144 82, 128 84, 110 83 C92 84, 76 82, 68 75 Z" fill="url(#mfD-${uid})"/>
          <path d="M90 46 Q104 52 114 43M118 52 Q128 57 136 51" fill="none" stroke="#2D160D" stroke-width="1.5" stroke-linecap="round" opacity="0.62"/>
          <g class="real-glaze">
            <rect x="84" y="54" width="11" height="8" rx="3" fill="#2A140C" transform="rotate(-14 89 58)"/>
            <rect x="108" y="42" width="12" height="8" rx="3" fill="#26120B" transform="rotate(10 114 46)"/>
            <rect x="125" y="60" width="11" height="8" rx="3" fill="#2A140C" transform="rotate(-8 130 64)"/>
            <circle cx="104" cy="66" r="4.5" fill="#29140C"/><circle cx="102.5" cy="64.5" r="1.4" fill="#8C624D" opacity="0.7"/>
          </g>
          <g class="real-crumb"><circle cx="72" cy="112" r="2" fill="#5A3524"/><circle cx="147" cy="113" r="2.2" fill="#4B2B1C"/></g>
        </g></svg>`;
    }

    if (product.cupStyle === 'cinnamon') {
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <linearGradient id="bnB-${uid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E7B37E"/><stop offset="55%" stop-color="#BD7C44"/><stop offset="100%" stop-color="#874C22"/></linearGradient>
          <linearGradient id="bnI-${uid}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="70%" stop-color="#F7EFE5"/><stop offset="100%" stop-color="#E8D8C5"/></linearGradient>
        </defs>${tabletop}${wispySteam}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="110" rx="68" ry="15" fill="url(#plate-${uid})" stroke="#DDD0C3" stroke-width="1.2"/>
          <ellipse cx="110" cy="108" rx="46" ry="10" fill="rgba(90,48,18,0.18)"/>
          <path d="M64 68 C64 50, 84 40, 110 40 C136 40, 156 50, 156 68 L153 96 C153 107, 134 113, 110 113 C86 113, 67 107, 67 96 Z" fill="url(#bnB-${uid})"/>
          <ellipse cx="110" cy="64" rx="44" ry="20" fill="#D5955A"/>
          <path d="M110 64 m-34 0 c0 -12, 68 -14, 68 0 c0 11, -56 12, -56 -1 c0 -9, 44 -10, 44 0 c0 7, -30 7, -30 0 c0 -4, 18 -4, 18 0" fill="none" stroke="#6E3514" stroke-width="3.4" stroke-linecap="round" opacity="0.88"/>
          <path class="real-glaze" d="M74 58 C84 48, 136 48, 146 58 C152 66, 148 80, 143 85 C140 88, 137 78, 133 78 C128 78, 127 93, 122 93 C117 93, 116 80, 108 80 C100 80, 99 95, 93 95 C88 95, 87 81, 82 80 C76 79, 70 72, 74 58 Z" fill="url(#bnI-${uid})" opacity="0.93"/>
          <g class="real-crumb" fill="#7D3E19" opacity="0.65"><circle cx="97" cy="60" r="1.2"/><circle cx="116" cy="58" r="1.4"/><circle cx="126" cy="65" r="1.1"/></g>
        </g></svg>`;
    }

    if (product.cupStyle === 'sandwich') {
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <linearGradient id="swB-${uid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#F2C887"/><stop offset="55%" stop-color="#D49548"/><stop offset="100%" stop-color="#9E5E20"/></linearGradient>
          <linearGradient id="swC-${uid}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFD86B"/><stop offset="60%" stop-color="#F4A929"/><stop offset="100%" stop-color="#D98216"/></linearGradient>
        </defs>${tabletop}${wispySteam}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="112" rx="74" ry="15" fill="url(#plate-${uid})" stroke="#DDD0C3" stroke-width="1.2"/>
          <polygon points="62,92 126,38 156,88" fill="#B5722E" stroke="#854B16" stroke-width="2" stroke-linejoin="round"/>
          <path class="real-glaze" d="M56 96 L112 48 L164 96 L156 105 C144 98, 134 112, 122 104 C112 97, 102 114, 90 105 C78 96, 68 106, 56 96 Z" fill="url(#swC-${uid})"/>
          <polygon points="56,98 112,48 164,98" fill="url(#swB-${uid})" stroke="#8C4F1A" stroke-width="2.4" stroke-linejoin="round"/>
          <g stroke="#7A4012" stroke-width="3.2" stroke-linecap="round" opacity="0.58">
            <line x1="88" y1="74" x2="112" y2="62"/><line x1="78" y1="86" x2="124" y2="64"/>
            <line x1="88" y1="93" x2="136" y2="71"/><line x1="112" y1="94" x2="147" y2="79"/>
          </g>
          <g class="real-crumb"><ellipse cx="112" cy="70" rx="7" ry="3.2" fill="#5D8C49" transform="rotate(-24 112 70)"/><ellipse cx="119" cy="73" rx="6" ry="2.8" fill="#77AA5F" transform="rotate(18 119 73)"/></g>
        </g></svg>`;
    }

    if (product.cupStyle === 'cheesecake') {
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <linearGradient id="ckF-${uid}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FFFDF8"/><stop offset="70%" stop-color="#F6EBD8"/><stop offset="100%" stop-color="#E5D2B5"/></linearGradient>
          <linearGradient id="ckT-${uid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7B4C96"/><stop offset="55%" stop-color="#512B69"/><stop offset="100%" stop-color="#351A48"/></linearGradient>
        </defs>${tabletop}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="112" rx="70" ry="15" fill="url(#plate-${uid})" stroke="#DDD0C3" stroke-width="1.2"/>
          <polygon points="62,98 158,92 158,104 62,108" fill="#B57E48"/>
          <polygon points="62,98 158,92 152,88 66,93" fill="#CFA06A"/>
          <polygon points="62,64 158,56 158,93 62,99" fill="url(#ckF-${uid})"/>
          <polygon points="62,64 128,40 158,56" fill="#FBF3E4"/>
          <path class="real-glaze" d="M62 64 L128 40 L158 56 L158 64 C150 61, 147 76, 141 75 C135 74, 134 62, 126 63 C117 64, 115 80, 108 79 C101 78, 101 65, 92 66 C84 67, 81 78, 75 77 C69 76, 68 67, 62 68 Z" fill="url(#ckT-${uid})"/>
          <g class="real-crumb">
            <circle cx="116" cy="48" r="6.5" fill="#3B2559"/><circle cx="114" cy="46" r="2" fill="#9D85C4" opacity="0.7"/>
            <circle cx="129" cy="51" r="6" fill="#2E1B47"/><circle cx="105" cy="54" r="5.5" fill="#462D6B"/>
            <ellipse cx="137" cy="45" rx="7" ry="3.2" fill="#5D9255" transform="rotate(-28 137 45)"/>
          </g>
        </g></svg>`;
    }

    // ICED DRINKS
    if (product.cupStyle === 'iced-coffee' || product.cupStyle === 'frappe' || product.cupStyle === 'berry') {
      const isFrappe = product.cupStyle === 'frappe';
      const isBerry = product.cupStyle === 'berry';
      return `<svg viewBox="0 0 220 140" width="100%" height="100%">
        <defs>${commonDefs}
          <linearGradient id="glL-${uid}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${liquid}"/><stop offset="68%" stop-color="${product.liquidWeak}"/><stop offset="100%" stop-color="${liquid}"/></linearGradient>
          <linearGradient id="glS-${uid}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/><stop offset="20%" stop-color="#FFFFFF" stop-opacity="0.1"/><stop offset="82%" stop-color="#FFFFFF" stop-opacity="0.06"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.48"/></linearGradient>
        </defs>${tabletop}
        <g class="real-float" filter="url(#sh-${uid})">
          <ellipse cx="110" cy="116" rx="34" ry="8" fill="rgba(45,30,22,0.2)"/>
          <path d="M124 10 L108 106" stroke="${isBerry ? '#6D9E68' : '#C68B59'}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M77 36 H143 L135 110 C134 116, 124 119, 110 119 C96 119, 86 116, 85 110 Z" fill="rgba(255,255,255,0.34)" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
          <path d="M80 48 H140 L133 108 C132 113, 122 115, 110 115 C98 115, 88 113, 87 108 Z" fill="url(#glL-${uid})" opacity="0.93"/>
          ${isFrappe
            ? `<path d="M77 42 C78 24, 142 24, 143 42 C134 48, 86 48, 77 42 Z" fill="#FFFDF9"/>
               <path d="M85 32 C94 18, 126 18, 134 32 C122 37, 98 37, 85 32 Z" fill="#F8F0E5"/>
               <path class="real-glaze" d="M84 36 Q102 45 118 33 Q128 28 136 39" fill="none" stroke="#C57B32" stroke-width="3.2" stroke-linecap="round"/>`
            : `<g class="real-ice"><rect x="89" y="53" width="17" height="16" rx="4" fill="rgba(255,255,255,0.52)" stroke="rgba(255,255,255,0.85)" stroke-width="1.2" transform="rotate(-12 97 61)"/></g>
               <g class="real-ice i2"><rect x="111" y="60" width="17" height="16" rx="4" fill="rgba(255,255,255,0.48)" stroke="rgba(255,255,255,0.82)" stroke-width="1.2" transform="rotate(14 119 68)"/></g>`}
          ${isBerry
            ? `<g class="real-bubble" fill="rgba(255,255,255,0.68)"><circle cx="94" cy="94" r="2.2"/><circle cx="112" cy="98" r="2.6"/><circle cx="124" cy="86" r="1.9"/></g>
               <circle cx="96" cy="46" r="5" fill="#781A33"/><circle cx="106" cy="44" r="4.5" fill="#C42B4F"/>
               <ellipse cx="124" cy="42" rx="8" ry="3.8" fill="#5C9455" transform="rotate(-24 124 42)"/>`
            : ''}
          <path d="M77 36 H143 L135 110 C134 116, 124 119, 110 119 C96 119, 86 116, 85 110 Z" fill="url(#glS-${uid})"/>
          <ellipse cx="110" cy="36" rx="33" ry="5.5" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.8"/>
          <g fill="rgba(255,255,255,0.72)"><circle cx="88" cy="76" r="1.8"/><circle cx="131" cy="72" r="1.7"/></g>
        </g></svg>`;
    }

    // HOT COFFEE, TEA & HOT CHOCOLATE
    const isTea = product.category === 'Tea';
    const isEspresso = product.cupStyle === 'espresso';
    const isLatte = product.cupStyle === 'latte';
    const isHotChoco = product.cupStyle === 'hot-choco';
    const cupScale = isEspresso ? 'translate(110 78) scale(0.86) translate(-110 -78)' : '';

    return `<svg viewBox="0 0 220 140" width="100%" height="100%">
      <defs>${commonDefs}
        <radialGradient id="brT-${uid}" cx="45%" cy="42%" r="60%"><stop offset="0%" stop-color="${product.liquidWeak}"/><stop offset="68%" stop-color="${liquid}"/><stop offset="100%" stop-color="#2B160D"/></radialGradient>
      </defs>${tabletop}${wispySteam}
      <g class="real-float" transform="${cupScale}" filter="url(#sh-${uid})">
        <ellipse cx="108" cy="112" rx="58" ry="13" fill="url(#plate-${uid})" stroke="#D9CBBF" stroke-width="1.2"/>
        <ellipse cx="108" cy="110" rx="34" ry="7.5" fill="rgba(75,50,35,0.18)"/>
        <path d="M144 63 C164 62, 166 93, 140 94" fill="none" stroke="url(#ceramic-${uid})" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M68 54 H148 L142 92 C139 106, 126 113, 108 113 C90 113, 77 106, 74 92 Z" fill="url(#ceramic-${uid})" stroke="#DDD0C2" stroke-width="1.2"/>
        <path d="M81 62 C80 78, 83 94, 90 105" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="108" cy="54" rx="40" ry="11.5" fill="#FFFDF9" stroke="#D8C9BA" stroke-width="1.5"/>
        <ellipse cx="108" cy="55" rx="36" ry="9.5" fill="url(#brT-${uid})"/>
        ${isLatte
          ? `<g class="real-glaze" fill="${crema}" opacity="0.9"><path d="M108 59 C100 54, 98 48, 108 52 C118 48, 116 54, 108 59 Z"/><ellipse cx="108" cy="54" rx="14" ry="3.2" opacity="0.55"/></g>`
          : isHotChoco
          ? `<g class="real-ice"><rect x="92" y="48" width="13" height="9" rx="3.5" fill="#FFFDF9" stroke="#E5D6C7" stroke-width="1" transform="rotate(-10 98 52)"/><rect x="110" y="47" width="13" height="9" rx="3.5" fill="#FFF7EB" stroke="#E5D6C7" stroke-width="1" transform="rotate(12 116 51)"/></g>`
          : `<ellipse class="real-glaze" cx="106" cy="54" rx="22" ry="5" fill="${crema}" opacity="${product.cupStyle === 'cappuccino' ? '0.88' : '0.32'}"/>`}
        ${product.cupStyle === 'cappuccino'
          ? `<g fill="#5C341E" opacity="0.65"><circle cx="99" cy="53" r="1.2"/><circle cx="107" cy="51" r="1.4"/><circle cx="115" cy="54" r="1.2"/></g>`
          : ''}
        ${isTea
          ? `<line x1="126" y1="57" x2="132" y2="82" stroke="#8C5A3C" stroke-width="1.4"/><rect class="real-crumb" x="126" y="81" width="12" height="14" rx="2" fill="${product.id === 'matcha-tea' ? '#6D9A63' : '#C68B59'}" stroke="#FFFDF9" stroke-width="1"/>`
          : ''}
        <g class="real-crumb"><ellipse cx="66" cy="113" rx="6" ry="3.8" fill="#5D3722" transform="rotate(-18 66 113)"/><path d="M62 114 Q66 111 70 112" fill="none" stroke="#D9BFA8" stroke-width="0.9"/></g>
      </g></svg>`;
  }

  function renderProducts() {
    const filtered = VC.state.filter === 'all' ? VC.PRODUCTS : VC.PRODUCTS.filter((p) => p.category === VC.state.filter);
    productsGrid.innerHTML = filtered
      .map((p) => {
        const isSel = VC.state.selectedProduct && VC.state.selectedProduct.id === p.id;
        return `
        <article class="product-card ${isSel ? 'selected-custom' : ''}" data-id="${p.id}">
          <div class="product-banner" style="background: ${p.bg}" data-select="${p.id}" title="Hover to animate • Click to customize">
            <span class="product-cat-badge">${p.category}</span>
            <div class="realistic-scene">${buildRealisticIllustration(p)}</div>
          </div>
          <div class="product-info">
            <div class="product-top">
              <h3 class="product-name">${p.name}</h3>
              <span class="product-price">₹${p.price}</span>
            </div>
            <p class="product-desc">${p.desc}</p>
            <div class="product-actions">
              <button type="button" class="btn-customize" data-customize="${p.id}">Customize</button>
              <button type="button" class="btn-quick-add" data-quickadd="${p.id}">+ Add</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderCustomizerControls(mode) {
    const cfg = VC.CUSTOMIZER_MODES[mode];
    ['size', 'sugar', 'strength', 'flavor'].forEach((key) => {
      const box = document.querySelector(`.option-pills[data-group="${key}"]`);
      if (!box) return;
      const lbl = box.previousElementSibling;
      if (lbl) lbl.textContent = cfg[key].label;
      box.innerHTML = cfg[key].options
        .map((opt) => {
          const active = VC.state.custom[key] === opt.value ? 'active' : '';
          const tag = opt.tag ? ` <small>${opt.tag}</small>` : '';
          return `<button type="button" class="pill-btn ${active}" data-value="${opt.value}">${opt.label}${tag}</button>`;
        })
        .join('');
    });
  }

  function buildCustomizablePreviewSVG() {
    const p = VC.state.selectedProduct;
    const { size, sugar, strength, flavor } = VC.state.custom;
    const isSnack = p.category === 'Snacks';
    const scale = size === 'Small' ? 0.85 : size === 'Large' || size === 'Box (4)' ? 1.12 : size === 'Duo' ? 1.05 : 0.98;
    const baseArt = buildRealisticIllustration(p, {
      uid: `custom-${p.id}`,
      liquid: strength === 'Weak' ? p.liquidWeak : p.liquidStrong,
      showSteam: isSnack ? sugar === 'Oven Warmed' : true,
      isCustom: true,
    });

    const overlayBadge = isSnack
      ? `<g transform="translate(14 106)"><rect x="0" y="0" width="66" height="22" rx="11" fill="rgba(255,253,249,0.92)" stroke="#DCC6B0" stroke-width="1.2"/><text x="33" y="14" text-anchor="middle" font-size="9" font-weight="700" fill="#5A3F32">${size}</text></g>`
      : sugar === 'Sugar'
      ? `<g transform="translate(14 102)"><rect x="0" y="6" width="13" height="13" rx="3" fill="#FFFDF9" stroke="#D9C5B2" stroke-width="1.5" transform="rotate(-12 6 12)"/><rect x="12" y="10" width="12" height="12" rx="3" fill="#FFFDF9" stroke="#D9C5B2" stroke-width="1.5" transform="rotate(10 18 16)"/></g>`
      : `<g transform="translate(16 104)"><circle cx="12" cy="12" r="11" fill="#E8F3E8" stroke="#6B8F71" stroke-width="1.5"/><text x="12" y="15.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#3D6043">0g</text></g>`;

    const flavorPill =
      flavor !== 'Classic'
        ? `<g transform="translate(132 106)"><rect x="0" y="0" width="76" height="22" rx="11" fill="rgba(198,139,89,0.92)"/><text x="38" y="14" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFDF9">${flavor.slice(0, 12)}</text></g>`
        : '';

    return `<div style="width:196px;height:142px;position:relative;display:flex;align-items:center;justify-content:center;">
      <div style="width:100%;height:100%;transform:scale(${scale});transition:transform 0.35s ease;">${baseArt}</div>
      <svg viewBox="0 0 220 140" style="position:absolute;inset:0;pointer-events:none;">${overlayBadge}${flavorPill}</svg>
    </div>`;
  }

  function updateCustomizerUI(shouldRotate = false) {
    const p = VC.state.selectedProduct;
    customizerTitle.textContent = `Customize ${p.name}`;
    customizerPrice.textContent = `₹${VC.calculateCustomPrice(p, VC.state.custom)}`;
    previewBadges.innerHTML = `
      <span class="preview-chip">${VC.state.custom.size}</span>
      <span class="preview-chip">${VC.state.custom.sugar}</span>
      <span class="preview-chip">${VC.state.custom.flavor}</span>
      <span class="preview-chip">${VC.state.custom.strength}</span>
    `;

    if (shouldRotate) {
      cupRotator.classList.remove('spin-a', 'spin-b');
      void cupRotator.offsetWidth;
      VC.state.spinToggle = !VC.state.spinToggle;
      cupRotator.classList.add(VC.state.spinToggle ? 'spin-a' : 'spin-b');
      setTimeout(() => {
        cupPreviewSvg.innerHTML = buildCustomizablePreviewSVG();
      }, 220);
    } else {
      cupPreviewSvg.innerHTML = buildCustomizablePreviewSVG();
    }
  }

  function selectProductForCustomizer(product) {
    const nextMode = product.category === 'Snacks' ? 'snack' : 'drink';
    VC.state.selectedProduct = product;
    if (VC.state.mode !== nextMode) {
      VC.state.mode = nextMode;
      VC.state.custom =
        nextMode === 'snack'
          ? { size: 'Single', sugar: 'Oven Warmed', strength: 'Extra Crisp', flavor: 'Classic' }
          : { size: 'Medium', sugar: 'Sugar', strength: 'Strong', flavor: 'Classic' };
      renderCustomizerControls(nextMode);
    }
    updateCustomizerUI(true);
  }

  VC.banners = {
    init() {
      productsGrid = document.getElementById('products-grid');
      categoryFiltersEl = document.querySelector('.category-filters');
      customizerTitle = document.getElementById('customizer-title');
      customizerPrice = document.getElementById('customizer-price');
      cupRotator = document.getElementById('cup-rotator');
      cupPreviewSvg = document.getElementById('cup-preview-svg');
      previewBadges = document.getElementById('preview-badges');
      addCustomBtn = document.getElementById('add-custom-btn');

      categoryFiltersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        categoryFiltersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        VC.state.filter = btn.dataset.filter;
        renderProducts();
      });

      productsGrid.addEventListener('mousemove', (e) => {
        const banner = e.target.closest('.product-banner');
        if (!banner) return;
        const r = banner.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        banner.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        banner.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        banner.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(1)}deg`);
        banner.style.setProperty('--ry', `${((x - 0.5) * 14).toFixed(1)}deg`);
      });

      productsGrid.addEventListener('mouseout', (e) => {
        const banner = e.target.closest('.product-banner');
        if (!banner || banner.contains(e.relatedTarget)) return;
        banner.style.setProperty('--rx', '0deg');
        banner.style.setProperty('--ry', '0deg');
      });

      productsGrid.addEventListener('click', (e) => {
        const customizeId =
          e.target.closest('[data-customize]')?.dataset.customize ||
          e.target.closest('[data-select]')?.dataset.select;
        const quickAddId = e.target.closest('[data-quickadd]')?.dataset.quickadd;

        if (customizeId) {
          const p = VC.PRODUCTS.find((x) => x.id === customizeId);
          if (p) {
            selectProductForCustomizer(p);
            renderProducts();
            document.querySelector('.customizer-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else if (quickAddId) {
          const p = VC.PRODUCTS.find((x) => x.id === quickAddId);
          if (p) {
            const defaults =
              p.category === 'Snacks'
                ? { size: 'Single', sugar: 'Oven Warmed', strength: 'Extra Crisp', flavor: 'Classic' }
                : { size: 'Medium', sugar: 'Sugar', strength: 'Strong', flavor: 'Classic' };
            VC.billing.addItem(p, defaults);
          }
        }
      });

      document.querySelectorAll('.option-pills').forEach((groupEl) => {
        groupEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.pill-btn');
          if (!btn) return;
          groupEl.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          VC.state.custom[groupEl.dataset.group] = btn.dataset.value;
          updateCustomizerUI(true);
        });
      });

      addCustomBtn.addEventListener('click', () => {
        VC.billing.addItem(VC.state.selectedProduct, { ...VC.state.custom });
      });

      renderCustomizerControls('drink');
      renderProducts();
      updateCustomizerUI(false);
    },
  };
})(window.VelvetCafe);