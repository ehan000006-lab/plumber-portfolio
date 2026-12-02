(function () {
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  var soundBtn = document.querySelector('.sound-toggle');
  var header = document.querySelector('.site-header');
  var soundOn = true;
  try { soundOn = localStorage.getItem('sound') !== 'off'; } catch (e) {}
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.setAttribute('aria-label', soundOn ? '소리 끄기' : '소리 켜기');

  // 레퍼런스처럼 토글할 때 짧은 효과음 (Web Audio로 합성)
  var ctx;
  function blip(freq) {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(freq * 1.6, ctx.currentTime + 0.08);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  }

  function syncThemeLabel() {
    var dark = root.dataset.colorMode === 'dark';
    themeBtn.setAttribute('aria-label', dark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
  }
  syncThemeLabel();
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.colorMode === 'dark' ? 'light' : 'dark';
    root.dataset.colorMode = next;
    try { localStorage.setItem('color-mode', next); } catch (e) {}
    syncThemeLabel();
    blip(next === 'dark' ? 420 : 640);
  });

  soundBtn.addEventListener('click', function () {
    soundOn = !soundOn;
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundBtn.setAttribute('aria-label', soundOn ? '소리 끄기' : '소리 켜기');
    try { localStorage.setItem('sound', soundOn ? 'on' : 'off'); } catch (e) {}
    blip(520);
  });

  // 스크롤하면 헤더에 블러 배경
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 모바일 메뉴
  var menuBtn = document.querySelector('.menu-btn');
  var mobileNav = document.querySelector('.mobile-nav');
  menuBtn.addEventListener('click', function () {
    mobileNav.hidden = !mobileNav.hidden;
    menuBtn.setAttribute('aria-label', mobileNav.hidden ? '메뉴 열기' : '메뉴 닫기');
  });

  // 더 보기
  var more = document.querySelector('.show-more');
  more.addEventListener('click', function () {
    document.querySelectorAll('.post-hidden').forEach(function (p) { p.hidden = false; });
    more.parentElement.remove();
    blip(560);
  });
})();
