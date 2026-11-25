/* Cinematic intro: the official film with a short English introduction to the platform, synced to the picture. */
(function () {
  const A = App;
  const SRC = 'assets/media/intro-720p.mp4', POSTER = 'assets/media/intro-poster.jpg';
  // Narration lines (English). Counts come from the live data so they never drift from the platform.
  const LINES = () => [
    [0.6, 9.8, 'Welcome to CYBERNEXUS, a cybersecurity project by team ZERO TRACE.'],
    [10.6, 20.8, 'An interactive platform, in Arabic and English, about protecting the digital world.'],
    [21.6, 32.4, `Discover ${DATA.threats.length} threat categories and how they work, explained safely, with no real attack steps.`],
    [32.8, 42.8, `Then learn ${DATA.defenses.length} defenses: strong passwords, MFA, encryption, Zero Trust and more.`],
    [43.4, 59.6, `Practice in 10 hands-on labs, a SOC simulator, ${DATA.scenarios.length} decision scenarios and a forensics case.`],
    [60.4, 71.4, `Track your progress in Cyber Command and test yourself with ${DATA.quiz.length} quiz questions.`],
    [72.2, 86.8, `${DATA.academy.length} learning modules are waiting. Your journey starts now.`],
    [88.6, 97.2, 'Thank you for watching. Your journey into cybersecurity starts now.']
  ];
  const CHAPTERS = [0, 10.6, 21.6, 43.4, 60.4, 72.2, 87.6]; const TOTAL = 97.5;
  const ar = () => A.lang === 'ar';
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  A.Intro = {
    seen() { return !!A.store.get('introSeen', false); },
    open(opts) {
      opts = opts || {};
      if (document.querySelector('.intro')) return;
      const lines = LINES();
      const prevFocus = document.activeElement;
      const el = document.createElement('div');
      el.className = 'intro';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', ar() ? 'الفيلم التعريفي' : 'Introduction film');
      el.innerHTML = `
        <div class="intro-top">
          <img src="assets/brand/logo-primary.svg" alt="CYBERNEXUS" class="intro-logo">
          <span class="intro-label" lang="en" dir="ltr">INTRO FILM · <span data-t>0:00</span> / 1:37</span>
          <div class="intro-actions">
            <button class="btn small ghost" data-snd aria-pressed="false">${A.icon('volume')}<span>${ar() ? 'تشغيل الصوت' : 'Sound on'}</span></button>
            <button class="btn small" data-skip>${ar() ? 'تخطي المقدمة' : 'Skip intro'} ${A.icon(ar() ? 'arrow-left' : 'arrow-right')}</button>
          </div>
        </div>
        <div class="intro-stage">
          <div class="intro-frame">
            <video playsinline preload="auto" poster="${POSTER}" src="${SRC}" aria-describedby="introCap"></video>
            <i class="hud tl"></i><i class="hud tr"></i><i class="hud bl"></i><i class="hud br"></i>
            <button class="intro-play" data-play hidden aria-label="${ar() ? 'تشغيل الفيلم' : 'Play film'}">${A.icon('play')}</button>
            <div class="intro-end" hidden>
              <img src="assets/brand/emblem.svg" alt="">
              <p lang="en" dir="ltr">Protecting the digital world starts with knowledge.</p>
              <div class="row"><button class="btn primary" data-enter>${ar() ? 'ادخل المنصة' : 'Enter the platform'} ${A.icon(ar() ? 'arrow-left' : 'arrow-right')}</button><button class="btn ghost" data-replay>${A.icon('refresh')} ${ar() ? 'إعادة المشاهدة' : 'Replay'}</button></div>
            </div>
            <div class="intro-err" hidden><p>${ar() ? 'تعذّر تشغيل الفيلم على هذا الجهاز.' : 'The film could not be played on this device.'}</p><button class="btn primary" data-enter>${ar() ? 'ادخل المنصة' : 'Enter the platform'}</button></div>
          </div>
          <p class="intro-cap" id="introCap" lang="en" dir="ltr"><span></span></p>
          <div class="intro-bar" aria-hidden="true"><b></b>${CHAPTERS.map(c => `<i style="left:${(c / TOTAL * 100).toFixed(2)}%"></i>`).join('')}</div>
        </div>`;
      document.body.appendChild(el);
      document.documentElement.classList.add('intro-open');
      const v = el.querySelector('video'), cap = el.querySelector('.intro-cap span'), bar = el.querySelector('.intro-bar b'), tEl = el.querySelector('[data-t]');
      const playBtn = el.querySelector('[data-play]'), endEl = el.querySelector('.intro-end'), snd = el.querySelector('[data-snd]');
      let cur = -1;
      v.muted = !opts.sound;
      const setSnd = () => { snd.setAttribute('aria-pressed', String(!v.muted)); snd.querySelector('span').textContent = v.muted ? (ar() ? 'تشغيل الصوت' : 'Sound on') : (ar() ? 'كتم الصوت' : 'Mute'); snd.querySelector('svg') && (snd.querySelector('svg').outerHTML = A.icon(v.muted ? 'volume' : 'volume-x')); };
      const tryPlay = () => { const p = v.play(); if (p && p.catch) p.catch(() => { playBtn.hidden = false; }); };
      const close = () => {
        A.store.set('introSeen', true);
        try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
        el.classList.add('out');
        document.removeEventListener('keydown', key, true);
        setTimeout(() => { el.remove(); document.documentElement.classList.remove('intro-open'); const m = document.getElementById('app'); (prevFocus && prevFocus.focus && document.contains(prevFocus) ? prevFocus : m).focus({ preventScroll: true }); }, 450);
      };
      const key = e => {
        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if ((e.key === ' ' || e.key === 'k') && document.activeElement.tagName !== 'BUTTON') { e.preventDefault(); v.paused ? tryPlay() : v.pause(); }
        else if (e.key === 'm' || e.key === 'M') { v.muted = !v.muted; setSnd(); }
        else if (e.key === 'Tab') { const f = [...el.querySelectorAll('button:not([hidden])')].filter(b => b.offsetParent); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
      };
      document.addEventListener('keydown', key, true);
      v.addEventListener('timeupdate', () => {
        const t = v.currentTime; tEl.textContent = fmt(t); bar.style.width = (t / (v.duration || TOTAL) * 100) + '%';
        const i = lines.findIndex(l => t >= l[0] && t < l[1]);
        if (i !== cur) { cur = i; cap.classList.remove('on'); setTimeout(() => { cap.textContent = i >= 0 ? lines[i][2] : ''; if (i >= 0) cap.classList.add('on'); }, 180); }
      });
      v.addEventListener('play', () => { playBtn.hidden = true; endEl.hidden = true; });
      v.addEventListener('pause', () => { if (!v.ended) playBtn.hidden = false; });
      v.addEventListener('ended', () => { endEl.hidden = false; playBtn.hidden = true; el.querySelector('.intro-end [data-enter]').focus(); });
      v.addEventListener('error', () => { el.querySelector('.intro-err').hidden = false; playBtn.hidden = true; });
      v.addEventListener('click', () => { v.paused ? tryPlay() : v.pause(); });
      playBtn.onclick = tryPlay;
      snd.onclick = () => { v.muted = !v.muted; setSnd(); if (v.paused && !v.ended) tryPlay(); };
      el.querySelector('[data-skip]').onclick = close;
      el.querySelectorAll('[data-enter]').forEach(b => b.onclick = close);
      el.querySelector('[data-replay]').onclick = () => { v.currentTime = 0; tryPlay(); };
      setSnd();
      if (opts.autoplay === false || (reduce() && !opts.user)) playBtn.hidden = false; else tryPlay();
      setTimeout(() => (playBtn.hidden ? el.querySelector('[data-skip]') : playBtn).focus({ preventScroll: true }), 60);
      return el;
    }
  };
})();
