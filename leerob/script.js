// 소개 길이 토글 (짧게 / 길게)
document.querySelectorAll('.bio-toggle button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var target = btn.dataset.bio;
    document.querySelectorAll('.bio-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.querySelectorAll('.bio-panel').forEach(function (p) {
      p.hidden = p.dataset.panel !== target;
    });
  });
});
