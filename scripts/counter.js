/* Лічильники в блоці MEET YOUR COACH — прокручуються при доскролі.
   Логіка з Work/ука/assets/js/coach.js (easeOutQuad, 2 с, один раз за візит);
   додано підтримку пробілу як роздільника тисяч («60 000+»). */
(function () {
  var stats = document.querySelector('.coach__stats');
  if (!stats || !('IntersectionObserver' in window)) return;

  function animateNumber(el) {
    var target = el.textContent.trim();                 // "2.2M", "60 000+", "12+"
    var m = target.match(/\d[\d.,\s]*\d|\d/);
    if (!m) return;
    var num = m[0];
    var prefix = target.slice(0, m.index);
    var suffix = target.slice(m.index + num.length);
    var thousands = /^\d{1,3}([.,\s]\d{3})+$/.test(num);
    var sep = thousands ? num.match(/[.,\s]/)[0] : '';
    var decimals = !thousands && num.indexOf('.') > -1 ? num.split('.')[1].length : 0;
    var value = thousands ? parseInt(num.replace(/[.,\s]/g, ''), 10) : parseFloat(num);
    var duration = 2000, start = performance.now();

    function frame(now) {
      var p = Math.min((now - start) / duration, 1);
      var cur = p * (2 - p) * value;
      var txt = decimals ? cur.toFixed(decimals) : Math.floor(cur).toString();
      if (sep) txt = txt.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      el.textContent = prefix + txt + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target;                     // в кінці — точний текст з макету
    }
    requestAnimationFrame(frame);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.coach__stat b').forEach(animateNumber);
      io.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  io.observe(stats);
})();
