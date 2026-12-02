/* STUDENTS BEFORE / AFTER: Swiper 11 + відео у слайді.
   Логіка відео перенесена з «сука 79» (openVideo / killAllVideos):
   клік по слайду з data-video → <video> поверх постера, зупинка при гортанні. */
(function () {
  var root = document.querySelector('.ba__swiper');
  if (!root || typeof Swiper === 'undefined') return;
  var section = root.closest('.ba');

  function killAllVideos() {
    root.querySelectorAll('.ba__slide video').forEach(function (v) {
      v.pause();
      v.removeAttribute('src');
      v.load();
      var slide = v.closest('.ba__slide');
      if (slide) slide.classList.remove('is-playing');
      v.remove();
    });
  }

  function stopOtherVideos() {
    document.querySelectorAll('video').forEach(function (v) {
      if (!root.contains(v) && !v.paused) v.pause();
    });
  }

  function openVideo(slide, url) {
    killAllVideos();
    stopOtherVideos();
    slide.classList.add('is-playing');
    var v = document.createElement('video');
    v.src = url;
    v.controls = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.autoplay = true;
    v.preload = 'auto';
    v.addEventListener('ended', killAllVideos);
    slide.appendChild(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
  }

  var pending = null;
  var swiper = new Swiper(root, {
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 17.444,
    loop: true,
    initialSlide: 6,
    speed: 400,
    navigation: {
      prevEl: section.querySelector('.ba__arrow--prev'),
      nextEl: section.querySelector('.ba__arrow--next')
    },
    on: {
      slideChange: killAllVideos,
      slideChangeTransitionEnd: function () {
        // відкладений старт відео після підкручування бічного слайда в центр
        if (pending && pending.classList.contains('swiper-slide-active')) {
          openVideo(pending, pending.getAttribute('data-video'));
        }
        pending = null;
      }
    }
  });

  root.addEventListener('click', function (e) {
    if (e.target.tagName === 'VIDEO') return;
    var slide = e.target.closest('.ba__slide');
    if (!slide) return;
    var url = slide.getAttribute('data-video');
    if (!slide.classList.contains('swiper-slide-active')) {
      // бічний слайд: спершу підкручуємо його в центр, відео стартує після анімації
      var idx = parseInt(slide.getAttribute('data-swiper-slide-index'), 10);
      if (!isNaN(idx)) {
        pending = url ? slide : null;
        swiper.slideToLoop(idx);
        return;
      }
    }
    if (url) { e.preventDefault(); openVideo(slide, url); }
  });

  // інше відео на сторінці стартувало → гасимо відео слайдера
  document.addEventListener('play', function (e) {
    if (e.target.tagName === 'VIDEO' && !root.contains(e.target)) killAllVideos();
  }, true);
})();
