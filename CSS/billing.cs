/* =========================================================
   BILLING — PAPER BILL, PENCIL, TIP POPPER, SWITCH & PLANE
   ========================================================= */
.bill-wrapper {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.paper-bill {
  position: relative;
  overflow: visible;
  background: #fffcf5;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 31px,
    rgba(198, 139, 89, 0.12) 32px
  );
  padding: 26px 22px 24px;
  box-shadow: 0 14px 32px rgba(61, 44, 46, 0.11);
  border-left: 1px solid #eadcc9;
  border-right: 1px solid #eadcc9;
}

.paper-edge {
  position: absolute;
  left: 0;
  right: 0;
  height: 10px;
  background-size: 16px 10px;
}

.top-edge {
  top: -10px;
  background-image: radial-gradient(circle at 8px 0, transparent 6px, #fffcf5 6.5px);
}

.bottom-edge {
  bottom: -10px;
  background-image: radial-gradient(circle at 8px 10px, transparent 6px, #fffcf5 6.5px);
}

/* Animated Pencil */
.bill-pencil {
  position: absolute;
  top: 110px;
  left: 20px;
  z-index: 10;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.bill-pencil.writing {
  opacity: 1;
  animation: pencilScribble 0.85s ease-in-out forwards;
}

@keyframes pencilScribble {
  0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
  15% { transform: translate(35px, -4px) rotate(-10deg); }
  30% { transform: translate(75px, 3px) rotate(8deg); }
  45% { transform: translate(120px, -4px) rotate(-9deg); }
  60% { transform: translate(165px, 3px) rotate(8deg); }
  75% { transform: translate(215px, -3px) rotate(-8deg); }
  90% { transform: translate(250px, 0) rotate(4deg); opacity: 1; }
  100% { transform: translate(265px, -10px) rotate(12deg); opacity: 0; }
}

.bill-header {
  text-align: center;
}

.bill-header h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.35rem;
  color: var(--espresso);
}

.bill-meta {
  font-size: 0.76rem;
  color: var(--espresso-soft);
  margin-top: 2px;
}

.bill-divider {
  border-top: 1.5px dashed #d7c3ae;
  margin: 12px 0;
}

.bill-items-list {
  min-height: 155px;
  max-height: 255px;
  overflow-y: auto;
  padding-right: 4px;
}

.bill-empty {
  text-align: center;
  padding: 32px 10px;
  font-family: 'Caveat', cursive;
  color: #9e8a7e;
}

.bill-empty p {
  font-size: 1.35rem;
}

.bill-empty span {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.76rem;
  display: block;
  margin-top: 4px;
}

.bill-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px dotted rgba(198, 139, 89, 0.25);
}

.bill-row.handwrite-reveal {
  animation: inkReveal 0.8s ease-out forwards;
}

@keyframes inkReveal {
  0% { clip-path: inset(0 100% 0 0); opacity: 0.4; }
  100% { clip-path: inset(0 0 0 0); opacity: 1; }
}

.bill-item-title {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--espresso);
}

.bill-item-meta {
  font-family: 'Caveat', cursive;
  font-size: 0.98rem;
  color: var(--espresso-soft);
}

.bill-item-right {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.bill-item-price {
  font-family: 'Caveat', cursive;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--caramel-dark);
}

.bill-remove-btn {
  border: none;
  background: transparent;
  color: #b48a7a;
  font-size: 1rem;
  cursor: pointer;
  padding: 0 3px;
  line-height: 1;
}

.bill-remove-btn:hover {
  color: #c53030;
}

.bill-totals {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.88rem;
}

.total-row {
  display: flex;
  justify-content: space-between;
  color: var(--espresso-soft);
}

/* Barista Tip Toggle & Popper Effect */
.tip-bill-box {
  position: relative;
  padding: 8px 0 4px;
  border-top: 1px dashed rgba(198, 139, 89, 0.35);
  margin-top: 4px;
}

.tip-toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.tip-toggle-left {
  display: flex;
  align-items: center;
  gap: 9px;
  position: relative;
}

.tip-switch-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.tip-switch-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.tip-switch-track {
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 999px;
  background: #e6d7c7;
  border: 1px solid #d5c1ac;
  transition: background 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.tip-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fffdf9;
  box-shadow: 0 2px 6px rgba(61, 44, 46, 0.2);
  transition: transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tip-switch-input:checked + .tip-switch-track {
  background: linear-gradient(135deg, #c68b59 0%, #6b8f71 100%);
  border-color: transparent;
  box-shadow: 0 0 0 4px rgba(198, 139, 89, 0.16);
}

.tip-switch-input:checked + .tip-switch-track .tip-switch-knob {
  transform: translateX(20px);
}

.tip-switch-wrap.pop-bounce .tip-switch-track {
  animation: tipToggleBounce 0.42s cubic-bezier(0.34, 1.65, 0.64, 1);
}

@keyframes tipToggleBounce {
  0% { transform: scale(1); }
  45% { transform: scale(1.18, 0.9); }
  100% { transform: scale(1); }
}

.tip-label-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--espresso);
  cursor: pointer;
}

.tip-amount-value {
  font-family: 'Caveat', cursive;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--caramel-dark);
  transition: transform 0.25s ease, color 0.25s ease;
}

.tip-amount-value.active {
  color: var(--sage-deep);
  transform: scale(1.12);
}

.tip-presets {
  display: none;
  gap: 6px;
  margin-top: 8px;
  padding-left: 53px;
  animation: tipPresetIn 0.25s ease-out;
}

.tip-presets.open {
  display: flex;
}

@keyframes tipPresetIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

.tip-preset-btn {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-mild);
  background: #fff;
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--espresso-soft);
  cursor: pointer;
  transition: all 0.2s ease;
}

.tip-preset-btn.active,
.tip-preset-btn:hover {
  background: var(--sage-soft);
  color: var(--espresso);
  border-color: #9ab89e;
}

.tip-popper-layer {
  position: absolute;
  left: 22px;
  top: 50%;
  width: 0;
  height: 0;
  pointer-events: none;
  z-index: 30;
}

.popper-bit {
  position: absolute;
  left: 0;
  top: 0;
  width: var(--sz, 7px);
  height: var(--sh, 7px);
  border-radius: var(--br, 2px);
  background: var(--col, #c68b59);
  animation: tipPopperBurst var(--dur, 720ms) cubic-bezier(0.14, 0.85, 0.28, 1) forwards;
}

.popper-bit.star-bit {
  background: transparent;
  width: auto;
  height: auto;
  font-size: 11px;
  line-height: 1;
  color: var(--col, #f6ad55);
}

@keyframes tipPopperBurst {
  0% { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(0.4); }
  70% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(1.05); }
}

.tip-pop-badge {
  position: absolute;
  left: 22px;
  top: -6px;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--espresso);
  color: #fffdf9;
  font-size: 0.69rem;
  font-weight: 700;
  pointer-events: none;
  z-index: 35;
  animation: tipBadgeFloat 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes tipBadgeFloat {
  0% { opacity: 0; transform: translate(-50%, 6px) scale(0.65); }
  22% { opacity: 1; transform: translate(-50%, -18px) scale(1.08); }
  75% { opacity: 1; transform: translate(-50%, -30px) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -44px) scale(0.9); }
}

.grand-total {
  font-family: 'Caveat', cursive;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--espresso);
  padding-top: 4px;
}

.bill-footer-note {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.clear-bill-btn {
  border: none;
  background: none;
  color: var(--espresso-soft);
  font-size: 0.76rem;
  text-decoration: underline;
  cursor: pointer;
}

.thank-note {
  font-family: 'Caveat', cursive;
  font-size: 1.05rem;
  color: var(--caramel-dark);
}

.paper-bill.shake {
  animation: billShake 0.4s ease;
}

@keyframes billShake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-4px); }
}

/* Checkout Controls: Payment Switch + Basket Order Button */
.checkout-controls {
  background: rgba(255, 253, 249, 0.88);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-mild);
  border-radius: var(--radius-lg);
  padding: 18px;
  box-shadow: var(--shadow-card);
}

.payment-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--espresso-soft);
  margin-bottom: 10px;
}

.payment-switch {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: var(--bg-oat);
  border-radius: 14px;
  padding: 4px;
  border: 1px solid var(--border-mild);
  margin-bottom: 16px;
}

.switch-thumb {
  position: absolute;
  top: 4px;
  left: 4px;
  width: calc(33.333% - 3px);
  height: calc(100% - 8px);
  background: #fffdf9;
  border-radius: 11px;
  box-shadow: 0 4px 12px rgba(61, 44, 46, 0.1);
  transition: transform 0.35s cubic-bezier(0.34, 1.45, 0.64, 1);
  z-index: 1;
}

.switch-option {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 10px 6px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--espresso-soft);
  cursor: pointer;
  transition: color 0.25s ease;
}

.switch-option.active {
  color: var(--espresso);
}

.pay-icon {
  font-size: 1rem;
  transition: transform 0.25s ease;
}

.switch-option.active .pay-icon {
  transform: scale(1.2);
}

.place-order-btn {
  position: relative;
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(135deg, var(--sage-deep) 0%, #527358 100%);
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 10px 22px rgba(82, 115, 88, 0.3);
  transition: transform 0.35s ease, opacity 0.3s ease, border-radius 0.35s ease;
}

.place-order-btn:hover {
  transform: translateY(-2px);
}

.order-btn-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.basket-stage {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
}

.falling-cup {
  position: absolute;
  top: -22px;
  opacity: 0;
}

.place-order-btn:hover .falling-cup {
  animation: cupDropPreview 0.7s ease-in-out infinite;
}

@keyframes cupDropPreview {
  0% { top: -18px; opacity: 0; transform: rotate(-12deg); }
  50% { top: -2px; opacity: 1; transform: rotate(6deg); }
  100% { top: 4px; opacity: 0; transform: scale(0.7); }
}

.place-order-btn.basket-active .falling-cup {
  animation: cupDropIn 0.42s ease-in forwards;
}

.place-order-btn.basket-active .basket-svg {
  animation: basketZoom 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes cupDropIn {
  0% { top: -22px; opacity: 1; transform: scale(1.1); }
  80% { top: 2px; opacity: 1; transform: scale(0.85); }
  100% { top: 6px; opacity: 0; transform: scale(0.4); }
}

@keyframes basketZoom {
  0% { transform: translateX(0) scale(1); }
  45% { transform: translateX(0) scale(1.25) rotate(-8deg); }
  100% { transform: translateX(85px) scale(0.95) rotate(8deg); opacity: 0; }
}

.place-order-btn.folding {
  transform: perspective(500px) rotateX(68deg) skewX(-22deg) scale(0.35);
  border-radius: 4px;
  opacity: 0;
}

.order-toast {
  text-align: center;
  font-size: 0.8rem;
  color: #b85c38;
  min-height: 18px;
  margin-top: 8px;
  font-weight: 600;
}

/* Flying Origami Paper Plane & Trail */
.paper-plane {
  position: fixed;
  top: 0;
  left: 0;
  width: 96px;
  height: 64px;
  z-index: 999;
  pointer-events: none;
  opacity: 0;
  transform-origin: center center;
  will-change: transform, opacity;
  filter: drop-shadow(0 14px 18px rgba(61, 44, 46, 0.24));
}

.plane-trail-svg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 998;
  pointer-events: none;
}