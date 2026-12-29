/* =========================================================
   FEEDBACK — PAYMENT MODAL, GREEN TICK, 5 STARS & THUMBS UP
   ========================================================= */
window.VelvetCafe = window.VelvetCafe || {};

(function (VC) {
  'use strict';

  let paymentModal, modalBackdrop, modalClose, paymentStep, successStep;
  let modalTotal, modalBillRecap, paymentVisualBox, completePaymentBtn;
  let successToken, confettiBurst, newOrderBtn;
  let feedbackFormEl, feedbackDoneEl, starButtons, feedbackCaptionEl;
  let feedbackNoteInput, feedbackSubmitBtn, fbStageIconEl, fbDoneMetaEl;

  function buildPaymentVisual(method, totalAmount) {
    if (method === 'upi') {
      const modules = [
        '1111111010101111111', '1000001001001000001', '1011101011101011101',
        '1011101000101011101', '1011101010101011101', '1000001011001000001',
        '1111111010101111111', '0000000011000000000', '1011011101101011010',
        '0100100010010100101', '1101011011101101011', '0000000010101010100',
        '1111111011010101101', '1000001000101010010', '1011101011011101101',
        '1011101001100010110', '1011101010110101001', '1000001011001010110',
        '1111111001101101011',
      ];
      let rects = '';
      modules.forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
          if (row[c] === '1') rects += `<rect x="${c * 7}" y="${r * 7}" width="6.2" height="6.2" rx="1" fill="#3D2C2E" />`;
        }
      });
      return `<div class="qr-frame"><div class="qr-laser"></div><svg viewBox="0 0 133 133" width="144" height="144">${rects}</svg></div>
        <div class="upi-meta"><strong>Scan UPI QR • velvetbean@upi</strong><p>Pay <b>₹${totalAmount}</b> via GPay, PhonePe, or Paytm</p></div>`;
    }

    if (method === 'card') {
      return `<div class="nfc-zone" id="nfc-zone" title="Click to simulate NFC Tap">
        <svg viewBox="0 0 240 145" width="225" height="136">
          <rect x="26" y="42" width="110" height="84" rx="14" fill="#3D2C2E" />
          <rect x="36" y="52" width="90" height="64" rx="8" fill="#524042" />
          <g class="nfc-waves" fill="none" stroke="#8AD1A3" stroke-width="2.6" stroke-linecap="round">
            <circle class="w1" cx="81" cy="84" r="10" /><circle class="w2" cx="81" cy="84" r="18" /><circle class="w3" cx="81" cy="84" r="26" />
          </g>
          <g class="nfc-card-anim">
            <defs><linearGradient id="nfcCardGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#C68B59" /><stop offset="100%" stop-color="#8C5A3C" /></linearGradient></defs>
            <rect x="108" y="20" width="112" height="70" rx="11" fill="url(#nfcCardGrad)" stroke="#FFF" stroke-width="1.5" />
            <rect x="122" y="38" width="20" height="15" rx="3" fill="#F2D08B" />
            <line x1="122" y1="68" x2="178" y2="68" stroke="#FFF" stroke-width="3" stroke-linecap="round" opacity="0.8" />
            <circle cx="196" cy="68" r="7" fill="#F4A261" opacity="0.9" /><circle cx="204" cy="68" r="7" fill="#E76F51" opacity="0.85" />
          </g>
        </svg>
        <p class="nfc-status" id="nfc-status">Tap Card / NFC Phone Here (Click to Test Tap)</p>
      </div>`;
    }

    return `<div class="cash-visual">
      <svg class="cash-anim" viewBox="0 0 220 130" width="210" height="124">
        <rect x="26" y="36" width="144" height="72" rx="10" fill="#A9CBB7" stroke="#5A836B" stroke-width="2.5" transform="rotate(-6 98 72)" />
        <rect x="34" y="28" width="144" height="72" rx="10" fill="#CFE3D5" stroke="#527A62" stroke-width="2.6" />
        <rect x="44" y="38" width="124" height="52" rx="6" fill="none" stroke="#6B947C" stroke-width="1.6" stroke-dasharray="4 3" />
        <circle cx="106" cy="64" r="18" fill="#8FB99E" /><text x="106" y="70" text-anchor="middle" font-size="20" font-weight="700" fill="#FFFDF9">₹</text>
        <circle cx="182" cy="92" r="16" fill="#E9C46A" stroke="#C59B38" stroke-width="2.4" /><text x="182" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#7B5E1B">₹</text>
        <circle cx="164" cy="102" r="12" fill="#F2D388" stroke="#C59B38" stroke-width="2.2" />
      </svg>
      <p class="upi-meta"><strong>Cash Payment Selected</strong><br/>Please keep <b>₹${totalAmount}</b> ready at counter or delivery.</p>
    </div>`;
  }

  function clearFeedbackTimers() {
    VC.state.feedbackTimers.forEach((id) => clearTimeout(id));
    VC.state.feedbackTimers = [];
  }

  function resetFeedbackWidget() {
    clearFeedbackTimers();
    VC.state.feedbackRating = 0;
    feedbackFormEl.hidden = false;
    feedbackDoneEl.hidden = true;
    feedbackCaptionEl.textContent = '';
    feedbackNoteInput.value = '';
    feedbackSubmitBtn.disabled = true;
    fbStageIconEl.innerHTML = '';

    starButtons.forEach((btn) => {
      btn.classList.remove('is-rated', 'is-preview', 'is-spinning', 'has-tick');
      btn.querySelector('.fb-star-glints').innerHTML = '';
    });
  }

  function applyStarRating(rating) {
    clearFeedbackTimers();
    VC.state.feedbackRating = rating;

    starButtons.forEach((btn) => {
      const val = Number(btn.dataset.star);
      btn.classList.remove('is-spinning', 'has-tick');
      const glints = btn.querySelector('.fb-star-glints');
      glints.innerHTML = '';

      if (val > rating) {
        btn.classList.remove('is-rated');
      } else {
        const delay = (val - 1) * 95;
        VC.state.feedbackTimers.push(
          setTimeout(() => {
            btn.classList.add('is-rated');
            void btn.offsetWidth;
            btn.classList.add('is-spinning');
            glints.innerHTML = [0, 60, 120, 180, 240, 300]
              .map((a) => `<span class="star-glint-ray" style="--ga:${a}deg"></span>`)
              .join('');
          }, delay),
          setTimeout(() => {
            btn.classList.add('has-tick');
          }, delay + 280)
        );
      }
    });

    feedbackCaptionEl.textContent = VC.RATING_LABELS[rating] || '';
    feedbackSubmitBtn.disabled = false;
  }

  function playTickThenThumbUp() {
    if (!VC.state.feedbackRating) return;
    clearFeedbackTimers();

    const note = feedbackNoteInput.value.trim();
    feedbackFormEl.hidden = true;
    feedbackDoneEl.hidden = false;

    fbStageIconEl.innerHTML = `<svg viewBox="0 0 68 68" width="68" height="68"><circle class="fb-tick-circle" cx="34" cy="34" r="30" /><path class="fb-tick-path" d="M21 35 L30 44 L48 25" /></svg>`;
    fbDoneMetaEl.textContent = 'Saving your rating...';

    VC.state.feedbackTimers.push(
      setTimeout(() => {
        const colors = ['#F6B93B', '#38A169', '#C68B59', '#E88B8B', '#8FB382'];
        let sparks = '';
        for (let i = 0; i < 10; i++) {
          const ang = (Math.PI * 2 * i) / 10;
          const dist = 34 + (i % 2) * 10;
          sparks += `<span class="fb-thumb-spark" style="--sx:${(Math.cos(ang) * dist).toFixed(1)}px;--sy:${(Math.sin(ang) * dist).toFixed(1)}px;--sc:${colors[i % colors.length]};"></span>`;
        }
        fbStageIconEl.innerHTML = `<div class="fb-thumb-wrap">${sparks}
          <svg class="fb-thumb-svg" viewBox="0 0 64 64">
            <defs><linearGradient id="thumbGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#48BB78"/><stop offset="100%" stop-color="#2F855A"/></linearGradient></defs>
            <rect x="8" y="29" width="12" height="24" rx="4" fill="#C68B59" />
            <path d="M23 30 L32 11 C33.5 7.5 39 8.5 39 13.5 L37.5 26 H51 C54.5 26 57 29.2 56.2 32.8 L53 47 C52.2 50.5 49.1 53 45.5 53 H25 C23.3 53 22 51.7 22 50 V32 C22 31.2 22.4 30.5 23 30 Z" fill="url(#thumbGrad)" stroke="#FFFDF9" stroke-width="2" stroke-linejoin="round" />
          </svg></div>`;
        fbDoneMetaEl.textContent = note
          ? `You rated ${VC.state.feedbackRating}/5 ★ — "${note}"`
          : `You rated ${VC.state.feedbackRating}/5 ★ — See you again soon!`;
      }, 720)
    );
  }

  function launchConfetti() {
    confettiBurst.innerHTML = '';
    const colors = ['#38A169', '#C68B59', '#E9C46A', '#95B89A', '#E89A9A'];
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement('span');
      dot.className = 'confetti-dot';
      const angle = (Math.PI * 2 * i) / 24;
      const dist = 65 + Math.random() * 85;
      dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      dot.style.setProperty('--rot', `${Math.random() * 360}deg`);
      dot.style.background = colors[i % colors.length];
      confettiBurst.appendChild(dot);
    }
  }

  function closeModal() {
    clearFeedbackTimers();
    paymentModal.hidden = true;
  }

  VC.feedback = {
    openPaymentModal() {
      const { tax, tip, grandTotal } = VC.getTotalsBreakdown();
      modalTotal.textContent = `₹${grandTotal}`;
      const itemsHtml = VC.state.bill
        .map((it) => `<div class="recap-line"><span>${it.name} (${it.meta.split(',')[0]})</span><strong>₹${it.price}</strong></div>`)
        .join('');
      const taxHtml = `<div class="recap-line"><span>Café Tax (5%)</span><strong>₹${tax}</strong></div>`;
      const tipHtml = tip > 0 ? `<div class="recap-line"><span>Barista Tip</span><strong>₹${tip}</strong></div>` : '';
      modalBillRecap.innerHTML = itemsHtml + taxHtml + tipHtml;

      paymentVisualBox.innerHTML = buildPaymentVisual(VC.state.paymentMethod, grandTotal);
      const nfcZone = document.getElementById('nfc-zone');
      if (nfcZone) {
        nfcZone.addEventListener('click', () => {
          nfcZone.classList.add('tapped');
          const s = document.getElementById('nfc-status');
          if (s) s.textContent = 'NFC Tap Detected! Ready to complete payment ✓';
        });
      }

      paymentStep.hidden = false;
      successStep.hidden = true;
      paymentModal.hidden = false;
    },

    init() {
      paymentModal = document.getElementById('payment-modal');
      modalBackdrop = document.getElementById('modal-backdrop');
      modalClose = document.getElementById('modal-close');
      paymentStep = document.getElementById('payment-step');
      successStep = document.getElementById('success-step');
      modalTotal = document.getElementById('modal-total');
      modalBillRecap = document.getElementById('modal-bill-recap');
      paymentVisualBox = document.getElementById('payment-visual-box');
      completePaymentBtn = document.getElementById('complete-payment-btn');
      successToken = document.getElementById('success-token');
      confettiBurst = document.getElementById('confetti-burst');
      newOrderBtn = document.getElementById('new-order-btn');

      feedbackFormEl = document.getElementById('feedback-form');
      feedbackDoneEl = document.getElementById('feedback-done');
      starButtons = Array.from(document.querySelectorAll('.fb-star-btn'));
      feedbackCaptionEl = document.getElementById('feedback-caption');
      feedbackNoteInput = document.getElementById('feedback-note-input');
      feedbackSubmitBtn = document.getElementById('feedback-submit-btn');
      fbStageIconEl = document.getElementById('fb-stage-icon');
      fbDoneMetaEl = document.getElementById('fb-done-meta');

      const starRow = document.getElementById('star-rating-row');
      starRow.addEventListener('mouseover', (e) => {
        const btn = e.target.closest('.fb-star-btn');
        if (!btn) return;
        const val = Number(btn.dataset.star);
        starButtons.forEach((b) => b.classList.toggle('is-preview', Number(b.dataset.star) <= val));
      });
      starRow.addEventListener('mouseleave', () => {
        starButtons.forEach((b) => b.classList.remove('is-preview'));
      });
      starRow.addEventListener('click', (e) => {
        const btn = e.target.closest('.fb-star-btn');
        if (btn) applyStarRating(Number(btn.dataset.star));
      });

      feedbackSubmitBtn.addEventListener('click', playTickThenThumbUp);

      completePaymentBtn.addEventListener('click', () => {
        paymentStep.hidden = true;
        successStep.hidden = false;
        successToken.textContent = `VB-${VC.state.orderCounter}`;
        resetFeedbackWidget();
        launchConfetti();
      });

      modalClose.addEventListener('click', closeModal);
      modalBackdrop.addEventListener('click', closeModal);
      newOrderBtn.addEventListener('click', () => {
        VC.billing.resetOrder();
        closeModal();
      });
    },
  };
})(window.VelvetCafe);