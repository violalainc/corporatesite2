/* =========================================================
   ヘルシーライフ コーポレートサイト 共通スクリプト
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- スクロールイン演出 ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    // IntersectionObserver 非対応環境は即表示
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- FAQ アコーディオン（1つずつ開く） ---------- */
  var faqLists = document.querySelectorAll('.faq-list');
  faqLists.forEach(function (list) {
    var items = list.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        items.forEach(function (i) { i.classList.remove('open'); });
        if (!isOpen) { item.classList.add('open'); }
      });
    });
  });

  /* ---------- お問い合わせフォーム送信 ---------- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var formBody = contactForm.querySelector('.form-stack');
    var sentBody = contactForm.querySelector('.form-sent');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (formBody) { formBody.classList.add('form-hidden'); }
      if (sentBody) { sentBody.classList.remove('form-hidden'); }
    });
  }

});
