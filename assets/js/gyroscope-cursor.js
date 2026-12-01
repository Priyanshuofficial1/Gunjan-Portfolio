(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reducedMotion.matches) return;

  document.documentElement.classList.add("soft-glow-cursor-enabled");

  const cursor = document.createElement("div");
  cursor.className = "soft-glow-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<span class="soft-glow-cursor__halo"></span><svg class="soft-glow-cursor__arrow" viewBox="0 0 24 32" aria-hidden="true"><path class="cursor-arrow__outline" d="M1.4 1.2 1.4 29.1 9.1 21.7 14.2 31 18.2 28.9 13.2 19.1 22.5 19.1Z"/><path class="cursor-arrow__face" d="M2.6 3.1 2.6 26.2 9.5 19.7 14.8 29.2 16.6 28.2 11.4 18.2 20 18.2Z"/></svg>';
  document.body.appendChild(cursor);

  const interactiveSelector = 'a, button, [role="button"], input[type="submit"], input[type="button"], .button, .btn';
  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let targetX = x, targetY = y, frame = 0, visible = false;

  const render = () => {
    x += (targetX - x) * 0.24;
    y += (targetY - y) * 0.24;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2) frame = requestAnimationFrame(render);
    else frame = 0;
  };

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      x = targetX; y = targetY; visible = true;
      cursor.classList.add("is-visible");
    }
    if (!frame) frame = requestAnimationFrame(render);
  }, { passive: true });

  window.addEventListener("pointerover", (event) => {
    cursor.classList.toggle("is-hovering", Boolean(event.target.closest(interactiveSelector)));
  }, { passive: true });

  window.addEventListener("pointerdown", () => {
    cursor.classList.remove("is-clicking");
    void cursor.offsetWidth;
    cursor.classList.add("is-clicking");
  }, { passive: true });
  window.addEventListener("pointerup", () => cursor.classList.remove("is-clicking"), { passive: true });
  window.addEventListener("blur", () => cursor.classList.remove("is-visible"));
  window.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  window.addEventListener("pointerenter", () => { if (visible) cursor.classList.add("is-visible"); });
})();