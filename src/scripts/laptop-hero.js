// Laptop scroll hero (BUILD_SPEC section 6). Loaded only on the home page.
// Drives four CSS variables on .lapstage: --o (lid open), --t (text out),
// --s (screen on), --z (settle). Only transform and opacity animate.

const sec = document.querySelector('.lapsec');
const st = document.querySelector('.lapstage');
const cta = document.querySelector('.lapcta');

if (sec && st && cta) {
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;

  function tick() {
    raf = 0;

    // Reduced motion, or a very tall screen: show the open laptop with no scroll scene.
    const flat = reduce.matches || window.innerHeight >= 1400;
    sec.classList.toggle('flat', flat);

    let p;
    if (flat) {
      p = 1;
    } else {
      const r = sec.getBoundingClientRect();
      const total = r.height - st.offsetHeight;
      p = total > 0 ? clamp(-r.top / total) : 1;
    }

    const raw = clamp(p / 0.55);
    const o = 1 - Math.pow(1 - raw, 3); // ease-out cubic
    const t = clamp((p - 0.2) / 0.3);
    const s = clamp((raw - 0.7) / 0.3);
    const zr = clamp((p - 0.6) / 0.3);
    const z = zr * zr * (3 - 2 * zr); // smoothstep

    st.style.setProperty('--o', o.toFixed(4));
    st.style.setProperty('--t', t.toFixed(4));
    st.style.setProperty('--s', s.toFixed(4));
    st.style.setProperty('--z', z.toFixed(4));

    // Keep the CTAs out of the tab order until they are visible.
    cta.style.visibility = z > 0.05 ? 'visible' : 'hidden';
  }

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  reduce.addEventListener?.('change', onScroll);
  tick();
}
