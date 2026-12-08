// Модалка открыть
const englishOpenModalBtn = document.querySelector('#english-first-modal-btn');
const modalOpenActive = document.querySelector('#modal');

if (englishOpenModalBtn && modalOpenActive) {
  englishOpenModalBtn.addEventListener('click', () => {
    modalOpenActive.classList.toggle('active');
  });
}

// Модалка закрыть
const closeModalBtn = document.querySelector('#close-modal');

if (closeModalBtn && modalOpenActive) {
  closeModalBtn.addEventListener('click', () => {
    modalOpenActive.classList.remove('active');
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOpenActive && modalOpenActive.classList.contains('active')) {
    modalOpenActive.classList.remove('active');
  }
});

// Отзывы приближать
(function () {
  const block = document.querySelector('.reviews-photo-block');
  const overlay = document.getElementById('reviewZoom');
  if (!block || !overlay) return;

  const overlayImg = overlay.querySelector('img');
  if (!overlayImg) return;

  function openZoom(src) {
    overlayImg.src = src;
    overlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }

  function closeZoom() {
    overlay.classList.remove('is-active');
    document.body.style.overflow = '';
    setTimeout(() => { overlayImg.src = ''; }, 300);
  }

  block.addEventListener('click', function (e) {
    const img = e.target.closest('.photo-wrapper img');
    if (!img) return;
    openZoom(img.src);
  });

  overlay.addEventListener('click', closeZoom);

  window.addEventListener('scroll', function () {
    if (overlay.classList.contains('is-active')) closeZoom();
  }, { passive: true });

  window.addEventListener('touchmove', function () {
    if (overlay.classList.contains('is-active')) closeZoom();
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeZoom();
  });
})();