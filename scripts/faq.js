/* FAQ-акордеон (vanilla-версія jQuery-акордеона з «сука 79»):
   клік по питанню відкриває відповідь і закриває інші; повторний клік закриває. */
(function () {
  function setHeight(a, from, to) {
    a.style.height = from + 'px';
    a.offsetHeight; // reflow, щоб transition стартував
    a.style.height = to + 'px';
  }
  function open(item) {
    var a = item.querySelector('.faq__a');
    item.classList.add('is-open');
    item.querySelector('.faq__q').setAttribute('aria-expanded', 'true');
    setHeight(a, 0, a.scrollHeight);
  }
  function close(item) {
    var a = item.querySelector('.faq__a');
    var h = a.scrollHeight;
    item.classList.remove('is-open');
    item.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
    setHeight(a, h, 0);
  }
  document.querySelectorAll('.faq').forEach(function (faq) {
    faq.querySelectorAll('.faq__a').forEach(function (a) {
      a.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'height') a.style.height = '';
      });
    });
    faq.addEventListener('click', function (e) {
      var q = e.target.closest('.faq__q');
      if (!q || !faq.contains(q)) return;
      var item = q.closest('.faq__item');
      if (item.classList.contains('is-open')) {
        close(item);
      } else {
        faq.querySelectorAll('.faq__item.is-open').forEach(close);
        open(item);
      }
    });
  });
})();
