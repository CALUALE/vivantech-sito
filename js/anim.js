/* Vivantech · animazioni leggere del sito
   - i blocchi compaiono con una dissolvenza quando entrano nello schermo
   - i numeri della barra di fiducia "contano" fino al valore
   - tutto si spegne se il telefono chiede movimento ridotto */
(() => {
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sel = '.blk .eyebrow, .blk .ttl, .blk .sub, .tile, .steps3 li, .card, .prod, .faq details, .frm, .b2b, .shot, .map, .vgrid figure, .vids .wide, .flow li, .end .ttl, .end .sub, .end .row';
  const els = [...document.querySelectorAll(sel)];
  if (ridotto || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('anim');
  // ritardo a cascata per gli elementi fratelli (schede una dopo l'altra)
  els.forEach(el => {
    const fratelli = [...el.parentElement.children].filter(x => els.includes(x));
    const i = fratelli.indexOf(el);
    el.style.setProperty('--d', Math.min(i, 6) * 90 + 'ms');
    el.classList.add('rv');
  });
  const io = new IntersectionObserver(voci => voci.forEach(v => {
    if (!v.isIntersecting) return;
    v.target.classList.add('in');
    io.unobserve(v.target);
    const n = v.target.querySelector && v.target.querySelector('[data-conta]');
    if (n) conta(n);
  }), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));

  function conta(el) {
    const fine = +el.dataset.conta, suf = el.dataset.suf || '', t0 = performance.now(), dur = 1400;
    const passo = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(fine * e) + suf;
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
})();
