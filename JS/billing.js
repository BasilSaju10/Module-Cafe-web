/* =========================================================
   BILLING — PAPER BILL, PENCIL, TIP POPPER & SPIRAL PLANE
   ========================================================= */
window.VelvetCafe = window.VelvetCafe || {};

(function (VC) {
  'use strict';

  let paperBill, billPencil, billItemsList, billSubtotal, billTax, billTotal;
  let billOrderNo, billDate, navCount, clearBillBtn;
  let tipToggleInput, tipSwitchWrap, tipPopperLayer, tipAmountValue, tipPresetsEl;
  let switchOptions, switchThumb, placeOrderBtn, orderToast, paperPlane;

  function triggerPencilAnimation() {
    const rows = billItemsList.querySelectorAll('.bill-row');
    const lastRow = rows[rows.length - 1];
    if (lastRow) {
      const billRect = paperBill.getBoundingClientRect();
      const rowRect = lastRow.getBoundingClientRect();
      billPencil.style.top = `${Math.max(76, rowRect.top - billRect.top - 10)}px`;
    }
    billPencil.classList.remove('writing');
    void billPencil.offsetWidth;
    billPencil.classList.add('writing');
  }

  function updateTotals() {
    const { subtotal, tax, grandTotal } = VC.getTotalsBreakdown();
    billSubtotal.textContent = `₹${subtotal}`;
    billTax.textContent = `₹${tax}`;
    billTotal.textContent = `₹${grandTotal}`;
    navCount.textContent = VC.state.bill.length;
  }

  function syncTipUI() {
    tipToggleInput.checked = VC.state.tipEnabled;
    tipPresetsEl.classList.toggle('open', VC.state.tipEnabled);
    tipAmountValue.textContent = VC.state.tipEnabled ? `₹${VC.state.tipAmount}` : '₹0';
    tipAmountValue.classList.toggle('active', VC.state.tipEnabled);
  }

  function triggerTipPopper(badgeText) {
    tipSwitchWrap.classList.remove('pop-bounce');
    void tipSwitchWrap.offsetWidth;
    tipSwitchWrap.classList.add('pop-bounce');

    tipPopperLayer.innerHTML = '';
    const colors = ['#F6B93B', '#38A169', '#C68B59', '#E88B8B', '#7EA172', '#E9C46A'];
    const total = 16;

    for (let i = 0; i < total; i++) {
      const bit = document.createElement('span');
      const isStar = i % 4 === 0;
      bit.className = isStar ? 'popper-bit star-bit' : 'popper-bit';

      const spreadRad = -Math.PI * 0.12 - (i / (total - 1)) * Math.PI * 0.76;
      const dist = 34 + Math.random() * 44;
      bit.style.setProperty('--tx', `${(Math.cos(spreadRad) * dist).toFixed(1)}px`);
      bit.style.setProperty('--ty', `${(Math.sin(spreadRad) * dist - 8).toFixed(1)}px`);
      bit.style.setProperty('--rot', `${(Math.random() * 340 - 170).toFixed(0)}deg`);
      bit.style.setProperty('--col', colors[i % colors.length]);
      bit.style.setProperty('--dur', `${(560 + Math.random() * 260).toFixed(0)}ms`);

      if (isStar) {
        bit.textContent = '★';
      } else {
        const isRibbon = i % 3 === 0;
        bit.style.setProperty('--sz', isRibbon ? '4px' : '6.5px');
        bit.style.setProperty('--sh', isRibbon ? '10px' : '6.5px');
        bit.style.setProperty('--br', i % 2 === 0 ? '50%' : '2px');
      }
      tipPopperLayer.appendChild(bit);
    }

    const badge = document.createElement('span');
    badge.className = 'tip-pop-badge';
    badge.textContent = badgeText;
    tipPopperLayer.appendChild(badge);

    setTimeout(() => {
      tipPopperLayer.innerHTML = '';
    }, 980);
  }

  function renderBill(animateLatest = false) {
    if (VC.state.bill.length === 0) {
      billItemsList.innerHTML = `
        <div class="bill-empty" id="bill-empty">
          <p>Your bill is blank...</p>
          <span>Pick a drink or warm snack to watch the pencil write your order!</span>
        </div>`;
    } else {
      billItemsList.innerHTML = VC.state.bill
        .map((item, idx) => {
          const isFresh = animateLatest && idx === VC.state.bill.length - 1;
          return `
          <div class="bill-row ${isFresh ? 'handwrite-reveal' : ''}">
            <div>
              <div class="bill-item-title">${idx + 1}. ${item.name}</div>
              <div class="bill-item-meta">${item.meta}</div>
            </div>
            <div class="bill-item-right">
              <span class="bill-item-price">₹${item.price}</span>
              <button type="button" class="bill-remove-btn" data-remove="${item.uid}" title="Remove">&times;</button>
            </div>
          </div>`;
        })
        .join('');
      billItemsList.scrollTop = billItemsList.scrollHeight;
    }

    updateTotals();
    if (animateLatest) requestAnimationFrame(triggerPencilAnimation);
  }

  function flyPaperPlaneLeftSpiral(startX, startY, onComplete) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const R = Math.max(105, Math.min(window.innerWidth * 0.25, window.innerHeight * 0.28, 200));

    const p0 = { x: startX, y: startY };
    const p3 = { x: cx - R, y: cy };
    const p1 = { x: Math.min(startX - 90, startX - (startX - p3.x) * 0.55), y: startY + 26 };
    const p2 = { x: p3.x - 18, y: p3.y + Math.max(95, R * 0.65) };

    const splitT = 0.34;
    const spiralTurns = Math.PI * 2.55;

    function evalPoint(t) {
      if (t <= splitT) {
        const u = t / splitT;
        const m = 1 - u;
        return {
          x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
          y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y,
        };
      }
      const u = (t - splitT) / (1 - splitT);
      const radius = R * Math.pow(1 - u, 1.18);
      const angle = Math.PI + spiralTurns * u;
      return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
    }

    const trailSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    trailSvg.setAttribute('class', 'plane-trail-svg');
    trailSvg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    const trailPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    trailPath.setAttribute('fill', 'none');
    trailPath.setAttribute('stroke', '#C68B59');
    trailPath.setAttribute('stroke-width', '2.5');
    trailPath.setAttribute('stroke-dasharray', '7 7');
    trailPath.setAttribute('stroke-linecap', 'round');
    trailPath.setAttribute('opacity', '0.72');
    trailSvg.appendChild(trailPath);
    document.body.appendChild(trailSvg);

    const pts = [];
    const duration = 1480;
    const startTime = performance.now();
    paperPlane.style.opacity = '1';

    function tick(now) {
      const rawT = Math.min(1, (now - startTime) / duration);
      const t = Math.min(1, rawT < 0.5 ? 2 * rawT * rawT * 0.25 + rawT * 0.75 : rawT);
      const pos = evalPoint(t);
      const ahead = evalPoint(Math.min(1, t + 0.008));
      const behind = evalPoint(Math.max(0, t - 0.008));
      const deg = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

      let scale = 0.65 + t * 0.72;
      let opacity = 1;
      if (rawT > 0.9) {
        const fade = (rawT - 0.9) / 0.1;
        scale += fade * 0.45;
        opacity = 1 - fade;
        trailPath.setAttribute('opacity', String((1 - fade) * 0.72));
      }

      paperPlane.style.opacity = String(opacity);
      paperPlane.style.transform = `translate3d(${pos.x - 48}px, ${pos.y - 32}px, 0) rotate(${deg}deg) scale(${scale})`;

      pts.push(`${pos.x.toFixed(1)},${pos.y.toFixed(1)}`);
      if (pts.length > 1) trailPath.setAttribute('d', `M ${pts.join(' L ')}`);

      if (rawT < 1) {
        requestAnimationFrame(tick);
      } else {
        paperPlane.style.opacity = '0';
        trailSvg.remove();
        onComplete();
      }
    }

    requestAnimationFrame(tick);
  }

  VC.billing = {
    addItem(product, opts) {
      VC.state.bill.push({
        uid: Date.now() + Math.random(),
        name: product.name,
        meta: `${opts.size}, ${opts.sugar}, ${opts.flavor}, ${opts.strength}`,
        price: VC.calculateCustomPrice(product, opts),
      });
      orderToast.textContent = '';
      renderBill(true);
    },

    resetOrder() {
      VC.state.bill = [];
      VC.state.tipEnabled = false;
      VC.state.orderCounter += 1;
      billOrderNo.textContent = `VB-${VC.state.orderCounter}`;
      syncTipUI();
      renderBill(false);
    },

    init() {
      paperBill = document.getElementById('paper-bill');
      billPencil = document.getElementById('bill-pencil');
      billItemsList = document.getElementById('bill-items-list');
      billSubtotal = document.getElementById('bill-subtotal');
      billTax = document.getElementById('bill-tax');
      billTotal = document.getElementById('bill-total');
      billOrderNo = document.getElementById('bill-order-no');
      billDate = document.getElementById('bill-date');
      navCount = document.getElementById('nav-count');
      clearBillBtn = document.getElementById('clear-bill-btn');

      tipToggleInput = document.getElementById('tip-toggle-input');
      tipSwitchWrap = document.getElementById('tip-switch-wrap');
      tipPopperLayer = document.getElementById('tip-popper-layer');
      tipAmountValue = document.getElementById('tip-amount-value');
      tipPresetsEl = document.getElementById('tip-presets');

      switchOptions = document.querySelectorAll('.switch-option');
      switchThumb = document.getElementById('switch-thumb');
      placeOrderBtn = document.getElementById('place-order-btn');
      orderToast = document.getElementById('order-toast');
      paperPlane = document.getElementById('paper-plane');

      billDate.textContent = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      billOrderNo.textContent = `VB-${VC.state.orderCounter}`;

      billItemsList.addEventListener('click', (e) => {
        const removeId = e.target.closest('[data-remove]')?.dataset.remove;
        if (!removeId) return;
        VC.state.bill = VC.state.bill.filter((item) => String(item.uid) !== String(removeId));
        renderBill(false);
      });

      clearBillBtn.addEventListener('click', () => {
        VC.state.bill = [];
        VC.state.tipEnabled = false;
        syncTipUI();
        renderBill(false);
      });

      tipToggleInput.addEventListener('change', () => {
        VC.state.tipEnabled = tipToggleInput.checked;
        if (VC.state.tipEnabled) triggerTipPopper(`+₹${VC.state.tipAmount} tip! ☕`);
        syncTipUI();
        updateTotals();
      });

      tipPresetsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.tip-preset-btn');
        if (!btn) return;
        VC.state.tipAmount = Number(btn.dataset.tip) || 20;
        tipPresetsEl.querySelectorAll('.tip-preset-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (VC.state.tipEnabled) triggerTipPopper(`₹${VC.state.tipAmount} ✨`);
        syncTipUI();
        updateTotals();
      });

      switchOptions.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          switchOptions.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-checked', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-checked', 'true');
          switchThumb.style.transform = `translateX(${idx * 100}%)`;
          VC.state.paymentMethod = btn.dataset.method;
        });
      });

      placeOrderBtn.addEventListener('click', () => {
        if (VC.state.isOrdering) return;
        if (VC.state.bill.length === 0) {
          paperBill.classList.remove('shake');
          void paperBill.offsetWidth;
          paperBill.classList.add('shake');
          orderToast.textContent = 'Please add at least one drink or snack first!';
          return;
        }

        VC.state.isOrdering = true;
        orderToast.textContent = '';
        placeOrderBtn.classList.add('basket-active');

        setTimeout(() => {
          const rect = placeOrderBtn.getBoundingClientRect();
          placeOrderBtn.classList.add('folding');
          flyPaperPlaneLeftSpiral(rect.left + rect.width / 2, rect.top + rect.height / 2, () => {
            placeOrderBtn.classList.remove('basket-active', 'folding');
            VC.state.isOrdering = false;
            VC.feedback.openPaymentModal();
          });
        }, 460);
      });

      syncTipUI();
      renderBill(false);
    },
  };
})(window.VelvetCafe);