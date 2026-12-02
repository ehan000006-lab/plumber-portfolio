(function () {
  // ---------- 팔레트 ----------
  var C = {
    wall: '#6f4526', wallD: '#5e3a1f', wallL: '#7d5030',
    beam: '#8f8174', beamD: '#6f655c', post: '#5c5753', postL: '#77716b', cap: '#4a4643',
    recess: '#e09a4a', recessD: '#c98538', frame: '#3b2614',
    sky1: '#d6a04c', sky2: '#e3b25c', sky3: '#ebc26e', cloud: '#a9a3c0', cloudL: '#c9c2d8',
    cityFar: '#b77732', cityNear: '#8c5422', cityWin: '#f3d27a',
    desk: '#f0bf62', deskD: '#d69f45', leg: '#b07a36',
    floor: '#9d8e84', floorD: '#8a7c72', light: '#c3b2a2', base: '#4e3220',
    laptop: '#2c2c30', screen: '#4f86e8', screenL: '#9cc3ff', metal: '#8a8a90',
    mug: '#c8453a', boiler: '#ece6da', boilerD: '#cfc6b6',
    copper: '#c47a3a', copperL: '#e09a5a', copperD: '#8f5427', valve: '#d03a2f',
    clock: '#efe7d6', clockR: '#5a3a20',
    hair: '#9b9b9b', hairD: '#7a7a7a', shirt: '#2e4a6b', shirtD: '#24394f', chair: '#3b2414', chairD: '#2a190e',
    tool: '#c8453a', toolD: '#9a2f27', paper: '#f4efe4'
  };

  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  // ---------- 방 그리기 (240 x 160 격자) ----------
  var canvas = document.querySelector('.scene-canvas');
  var g = canvas.getContext('2d');
  function R(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

  function drawRoom(t) {
    var rand = rng(7);
    R(0, 0, 240, 160, C.wall);
    // 벽 결
    for (var i = 0; i < 70; i++) R(Math.floor(rand() * 240), Math.floor(rand() * 138), 2, 1, rand() > .5 ? C.wallD : C.wallL);

    // 바닥
    R(0, 138, 240, 2, C.base);
    R(0, 140, 240, 20, C.floor);
    for (var y = 140; y < 160; y += 4) R(0, y, 240, 1, C.floorD);
    // 창으로 들어온 빛
    for (var ly = 0; ly < 20; ly++) R(0, 140 + ly, 38 - ly * 1.2, 1, C.light);

    // 왼쪽 벽 구리 배관 + 밸브
    R(14, 0, 3, 138, C.copper); R(14, 0, 1, 138, C.copperL); R(16, 0, 1, 138, C.copperD);
    R(13, 30, 5, 3, C.copperD); R(13, 96, 5, 3, C.copperD);
    R(17, 62, 22, 3, C.copper); R(17, 62, 22, 1, C.copperL); R(37, 62, 3, 30, C.copper); R(37, 62, 1, 30, C.copperL);
    R(11, 46, 9, 2, C.valve); R(14, 44, 3, 2, C.valve);

    // 달력
    R(22, 72, 14, 18, C.paper); R(22, 72, 14, 4, C.mug);
    for (var cy = 0; cy < 3; cy++) for (var cx = 0; cx < 4; cx++) R(24 + cx * 3, 78 + cy * 4, 2, 2, cx === 2 && cy === 1 ? C.mug : '#b9b0a0');

    // 기둥 + 들보
    R(46, 24, 7, 6, C.cap); R(187, 24, 7, 6, C.cap);
    R(40, 30, 160, 5, C.beam); R(40, 34, 160, 1, C.beamD); R(40, 30, 160, 1, '#a39587');
    R(46, 35, 7, 85, C.post); R(46, 35, 2, 85, C.postL);
    R(187, 35, 7, 85, C.post); R(187, 35, 2, 85, C.postL);

    // 창
    R(55, 38, 130, 64, C.recess); R(55, 38, 130, 2, C.recessD);
    R(59, 42, 122, 56, C.frame);
    var gx = 61, gy = 44, gw = 118, gh = 52;
    for (var sy = 0; sy < gh; sy++) R(gx, gy + sy, gw, 1, sy < 14 ? C.sky1 : sy < 30 ? C.sky2 : C.sky3);
    // 구름 (천천히 흐름)
    var off = Math.floor(t / 400) % gw;
    var clouds = [[4, 6, 26], [40, 10, 34], [86, 5, 22], [14, 20, 30], [62, 24, 40], [102, 16, 20]];
    clouds.forEach(function (c, k) {
      var x = ((c[0] + off * (k % 2 ? 1 : 0.5)) % (gw + 20)) - 10;
      var w = c[2];
      for (var p = 0; p < w; p++) {
        var px = gx + Math.floor(x + p);
        if (px < gx || px >= gx + gw) continue;
        R(px, gy + c[1], 1, 2, C.cloud);
        if (p > 3 && p < w - 3) R(px, gy + c[1] - 1, 1, 1, C.cloudL);
      }
    });
    // 도시 실루엣
    var r2 = rng(19), x2 = gx;
    while (x2 < gx + gw) {
      var bw = 3 + Math.floor(r2() * 6), bh = 10 + Math.floor(r2() * 18);
      R(x2, gy + gh - bh, Math.min(bw, gx + gw - x2), bh, C.cityFar); x2 += bw;
    }
    // 남산타워 같은 송신탑
    R(gx + 30, gy + 14, 1, 12, C.cityNear); R(gx + 29, gy + 20, 3, 3, C.cityNear);
    var r3 = rng(41), x3 = gx;
    while (x3 < gx + gw) {
      var nw = 4 + Math.floor(r3() * 7), nh = 6 + Math.floor(r3() * 12);
      var ww = Math.min(nw, gx + gw - x3);
      R(x3, gy + gh - nh, ww, nh, C.cityNear);
      if (r3() > .5 && ww > 2) R(x3 + 1, gy + gh - nh + 2, 1, 1, C.cityWin);
      x3 += nw;
    }
    R(120, 42, 2, 56, C.frame); // 창살

    // 시계
    R(204, 30, 10, 10, C.clockR); R(205, 31, 8, 8, C.clock);
    var ang = (t / 1000) % 60 / 60 * Math.PI * 2;
    R(208, 32, 1, 3, C.clockR); R(209, 35, 2, 1, C.clockR);
    R(208 + Math.round(Math.sin(ang) * 3), 35 - Math.round(Math.cos(ang) * 3), 1, 1, C.mug);

    // 보일러 + 배관
    R(198, 46, 26, 46, C.boiler); R(198, 46, 26, 2, '#fff'); R(222, 46, 2, 46, C.boilerD); R(198, 90, 26, 2, C.boilerD);
    R(203, 54, 16, 9, C.laptop); R(204, 55, 14, 7, C.screen); R(205, 56, 6, 1, C.screenL);
    R(205, 68, 4, 4, C.boilerD); R(213, 68, 4, 4, C.boilerD);
    R(203, 80, 16, 2, C.boilerD);
    [202, 208, 214, 219].forEach(function (px, k) {
      R(px, 92, 3, 46, C.copper); R(px, 92, 1, 46, C.copperL);
      R(px - 1, 100 + k * 3, 5, 2, k === 1 ? C.valve : C.copperD);
    });

    // 책상
    R(58, 100, 124, 6, C.desk); R(58, 100, 124, 1, '#f7d58b'); R(58, 106, 124, 3, C.deskD);
    R(62, 109, 5, 29, C.leg); R(173, 109, 5, 29, C.leg); R(62, 109, 5, 1, C.deskD); R(173, 109, 5, 1, C.deskD);

    // 액자 태블릿 (소개)
    R(76, 90, 13, 10, C.laptop); R(77, 91, 11, 8, C.screen); R(78, 92, 4, 1, C.screenL); R(78, 95, 7, 1, C.screenL);
    R(80, 100, 5, 1, C.metal);
    // 노트북 (시공 사례)
    R(110, 84, 20, 15, C.laptop); R(111, 85, 18, 13, C.screen);
    R(113, 87, 6, 1, C.screenL); R(113, 89, 12, 1, C.screenL); R(113, 91, 9, 1, C.screenL); R(113, 94, 4, 2, '#f2c14e');
    R(106, 99, 28, 2, C.metal); R(106, 100, 28, 1, '#6f6f75');
    // 머그
    R(136, 94, 5, 6, C.mug); R(141, 95, 2, 3, C.mug); R(137, 94, 3, 1, '#e86a5f');
    R(137, 91 - (Math.floor(t / 300) % 2), 1, 2, '#e9ddd0'); R(139, 90 + (Math.floor(t / 300) % 2), 1, 2, '#e9ddd0');
    // 휴대폰 (연락처)
    R(143, 101, 6, 3, C.laptop); R(144, 101, 4, 2, C.screen);
    // 공구 (몽키스패너)
    R(152, 101, 10, 1, '#a8b0bc'); R(161, 100, 3, 3, '#a8b0bc');

    // 의자에 앉은 사람 (뒷모습)
    R(108, 96, 14, 12, C.hair); R(108, 96, 14, 2, C.hairD); R(110, 99, 2, 2, C.hairD); R(117, 101, 3, 2, C.hairD);
    R(106, 106, 4, 3, '#f0c8a0'); R(120, 106, 4, 3, '#f0c8a0'); // 귀
    R(101, 108, 28, 10, C.shirt); R(101, 108, 28, 1, C.shirtD);
    R(128, 104, 7, 4, C.shirt); R(134, 102, 3, 3, '#f0c8a0'); // 오른팔
    R(104, 114, 22, 24, C.chair); R(104, 114, 22, 2, C.chairD); R(124, 116, 2, 22, C.chairD);
    R(106, 138, 2, 8, C.chairD); R(122, 138, 2, 8, C.chairD); R(114, 138, 2, 6, C.chairD);
    R(102, 146, 26, 1, '#6f655c');

    // 공구함
    R(150, 128, 20, 10, C.tool); R(150, 128, 20, 2, '#e05a4e'); R(150, 136, 20, 2, C.toolD);
    R(157, 124, 6, 1, '#2b2a28'); R(156, 125, 1, 3, '#2b2a28'); R(163, 125, 1, 3, '#2b2a28');
    R(158, 131, 4, 2, '#f2c14e');
  }

  // ---------- 캐릭터 스프라이트 (52세 배관공) ----------
  var SPRITE = [
    '....RRRRRR....',
    '...RRRRRRRR...',
    '...RRRWWRRR...',
    '..rrrrrrrrrrr.',
    '...HSSSSSSH...',
    '...SESSSSES...',
    '...SSSSSSSS...',
    '...sMMMMMMs...',
    '....SSSSSS....',
    '...WWBWWBWW...',
    '..WWWBBBBWWW..',
    '.SWWBBYYBBWWS.',
    '.SWBBBBBBBBWS.',
    '.S.BBBbbBBB.S.',
    '...BBBBBBBB...',
    '...BBBBBBBB...',
    '...BBB..BBB...',
    '...BBB..BBB...',
    '...bbb..bbb...',
    '...bbb..bbb...',
    '..KKKK..KKKK..',
    '..KKKK..KKKK..'
  ];
  var SP = { R: '#c8453a', r: '#9a2f27', W: '#f1ece2', H: '#a0a0a0', S: '#f0c8a0', s: '#d9a982', E: '#1d1a18', M: '#6e6e6e', B: '#2f5d9a', b: '#244a7c', Y: '#f2c14e', K: '#2b2420' };
  function drawSprite(ctx, ox, oy, rows) {
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var ch = row[x];
        if (ch === '.') continue;
        ctx.fillStyle = SP[ch]; ctx.fillRect(ox + x, oy + y, 1, 1);
      }
    });
  }
  var walker = document.querySelector('.walker').getContext('2d');
  drawSprite(walker, 0, 0, SPRITE);
  var av = document.querySelector('.id-avatar').getContext('2d');
  av.fillStyle = C.wall; av.fillRect(0, 0, 20, 14);
  av.fillStyle = C.wallD; av.fillRect(0, 11, 20, 3);
  drawSprite(av, 3, 1, SPRITE.slice(0, 13));

  // ---------- 애니메이션 루프 (구름·시계·김) ----------
  // 레퍼런스(Framer)는 '동작 줄이기' 설정과 무관하게 애니메이션이 동작하므로 동일하게 맞춤
  var reduce = false;
  function loop(t) { drawRoom(t); if (!reduce) requestAnimationFrame(loop); }
  requestAnimationFrame(loop);

  // ---------- 스크롤하면 방이 확대 ----------
  var scene = document.querySelector('.scene');
  var intro = document.querySelector('.intro');
  var room = document.querySelector('.room');
  function onScroll() {
    var p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 1.8)));
    if (!reduce) scene.style.setProperty('--zoom', (1 + p * 0.25).toFixed(3));
    // 레퍼런스처럼 스크롤할수록 방이 밝아짐
    room.style.setProperty('--light', (1 + p * 0.28).toFixed(3));
    intro.classList.toggle('is-hidden', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 인사말 타이핑 ----------
  var introP = intro.querySelector('p');
  var full = introP.innerHTML.split('<br>').join('\n');
  if (!reduce) {
    introP.style.whiteSpace = 'pre-line';
    introP.textContent = '';
    intro.classList.add('typing');
    var i = 0;
    (function type() {
      introP.textContent = full.slice(0, i++);
      if (i <= full.length) setTimeout(type, 22);
      else intro.classList.remove('typing');
    })();
  }

  // ---------- 메뉴 ----------
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('.menu');
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  toggle.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // ---------- 팝업 대화상자 ----------
  var modal = document.querySelector('.modal');
  var content = modal.querySelector('.modal-content');
  var lastFocus;
  var projects = {
    p1: ['망원동 빌라 난방 누수 탐지', '아랫집 천장 얼룩 신고로 출동. 열화상 카메라로 온수 배관 열 분포를 확인하고 청음 탐지기로 지점을 지름 20cm 안으로 좁혔습니다. 바닥 한 칸만 열어 보수, 공사 기간 하루.'],
    p2: ['1988년식 아파트 급수관 교체', '녹물과 수압 저하가 심했던 아연도강관을 PB관으로 전부 바꿨습니다. 욕실·주방 벽을 최소로 열고 분배기를 새로 달아 3일 만에 입주 가능 상태로 마무리.'],
    p3: ['상가 화장실 배수 개선', '비만 오면 역류하던 상가 화장실. 배수관 기울기가 거꾸로 잡혀 있어 타일을 걷고 구배 2%로 재시공했습니다. 이후 1년간 역류 0건.'],
    p4: ['단독주택 콘덴싱 보일러 시공', '20년 된 기름보일러 철거 후 콘덴싱 가스보일러로 교체. 난방 분배기와 온수 배관까지 정리해 겨울 난방비가 약 30% 줄었다는 연락을 받았어요.'],
    p5: ['동파된 계량기 긴급 교체', '한파 다음 날 아침 7시에 첫 전화를 받고, 빌라 6세대의 터진 계량기와 배관을 오후 4시까지 모두 교체했습니다. 계량기함 안쪽을 보온재로 다시 채우고 입주민들에게 동파 예방 요령을 안내했어요.'],
    p6: ['카페 주방 그리스트랩 설치', '매달 배수관이 막혀 영업을 멈추던 카페. 개수대 아래에 그리스트랩을 달고 배수 경로를 짧게 다시 잡아, 설치 후 8개월째 막힘 없이 운영 중입니다.'],
    p7: ['욕실 수전·샤워 배관 리모델링', '25년 된 매립 수전에서 물이 새던 아파트 욕실. 벽 타일을 최소로 열어 온·냉수 배관을 새로 바꾸고 온도 조절식 샤워 수전으로 교체했습니다. 공사 기간 이틀.'],
    p8: ['오래된 한옥 급수 배관 정비', '마당 아래 얕게 묻혀 겨울마다 얼던 아연 배관을 걷어 내고, 동결 깊이 아래로 PB관을 새로 묻었습니다. 기와와 마당 돌을 원래대로 되돌리는 데 가장 공을 들였어요.']
  };
  function openModal(key) {
    lastFocus = document.activeElement;
    if (projects[key]) {
      content.innerHTML = '<h2 id="modal-title"></h2><p></p>';
      content.querySelector('h2').textContent = projects[key][0];
      content.querySelector('p').textContent = projects[key][1];
    } else {
      var tpl = document.getElementById('tpl-' + key);
      if (!tpl) return;
      content.innerHTML = '';
      content.appendChild(tpl.content.cloneNode(true));
    }
    modal.hidden = false;
    modal.querySelector('.modal-close').focus();
  }
  function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open]');
    if (opener) { e.preventDefault(); openModal(opener.dataset.open); return; }
    if (e.target.closest('[data-close]')) {
      var link = e.target.closest('a[href^="#"]');
      closeModal();
      if (link) { e.preventDefault(); document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!menu.hidden) setMenu(false); }
  });
})();
