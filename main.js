/* ============================================================
   Miku Fan Site — main.js dùng chung 3 trang (JS thuần)
   1) Menu hamburger  2) Fade-in khi cuộn
   3) Fallback ảnh    4) Lightbox thư viện
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. Menu hamburger trên mobile ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-chinh');

  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Mở menu điều hướng');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    });
    // Đóng menu khi chọn link hoặc khi mở rộng lên desktop
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) closeMenu();
    });
  }

  /* ---------- 2. Fade-in khi cuộn (IntersectionObserver) ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    // Trình duyệt cũ: hiện hết nội dung, không dùng hiệu ứng
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 3. Ảnh thiếu/lỗi -> giữ nền gradient + nhãn ---------- */
  document.querySelectorAll('.media img').forEach(function (img) {
    var box = img.closest('.media');
    if (!box) return;
    var file = (img.getAttribute('src') || '').split('/').pop();
    box.setAttribute('data-name', file);
    function markMissing() { box.classList.add('is-missing'); }
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing(); // ảnh đã lỗi trước khi JS chạy
  });

  /* ---------- 4. Lightbox thư viện ảnh ---------- */
  var box = document.getElementById('lightbox');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.g-btn'));
  if (!box || buttons.length === 0) return;

  var lbImg = box.querySelector('.lb-img');
  var lbCap = box.querySelector('.lb-caption');
  var lbCount = box.querySelector('.lb-count');
  var btnClose = box.querySelector('.lb-close');
  var btnPrev = box.querySelector('.lb-prev');
  var btnNext = box.querySelector('.lb-next');
  var current = 0;
  var lastFocused = null;

  // Lấy dữ liệu ảnh + caption từ lưới
  var items = buttons.map(function (btn) {
    var img = btn.querySelector('img');
    var fig = btn.closest('.g-item');
    var cap = fig ? fig.querySelector('figcaption') : null;
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') || 'Ảnh minh họa Hatsune Miku',
      caption: cap ? cap.textContent.trim() : ''
    };
  });

  function render(i) {
    current = (i + items.length) % items.length; // vòng tròn
    var it = items[current];
    lbImg.src = it.src;
    lbImg.alt = it.alt;
    lbCap.textContent = it.caption;
    lbCount.textContent = (current + 1) + ' / ' + items.length;
  }

  function open(i) {
    lastFocused = document.activeElement;
    render(i);
    box.hidden = false;
    document.body.classList.add('no-scroll');
    btnClose.focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove('no-scroll');
    lbImg.removeAttribute('src');
    if (lastFocused) lastFocused.focus();
  }

  buttons.forEach(function (btn, i) {
    btn.addEventListener('click', function () { open(i); });
  });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { render(current - 1); });
  btnNext.addEventListener('click', function () { render(current + 1); });

  // Bấm ra ngoài ảnh (vùng nền tối) để đóng
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lb-stage')) close();
  });

  // Bàn phím: Esc đóng, mũi tên chuyển ảnh, Tab giữ trong dialog
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowLeft') { render(current - 1); }
    else if (e.key === 'ArrowRight') { render(current + 1); }
    else if (e.key === 'Tab') {
      var focusables = [btnClose, btnPrev, btnNext];
      var idx = focusables.indexOf(document.activeElement);
      e.preventDefault();
      var next = e.shiftKey ? idx - 1 : idx + 1;
      focusables[(next + focusables.length) % focusables.length].focus();
    }
  });
})();