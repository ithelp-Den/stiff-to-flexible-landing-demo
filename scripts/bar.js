/* Нижня панель з таймером: показуємо після прокрутки > 200px (як #menu у «сука 79»). */
(function () {
  var bar = document.querySelector('.bar');
  if (!bar) return;
  function toggleBar() {
    var show = (window.pageYOffset || document.documentElement.scrollTop) > 200;
    bar.classList.toggle('fixed', show);
    bar.classList.toggle('default', !show);
  }
  window.addEventListener('scroll', toggleBar, { passive: true });
  toggleBar();
})();
