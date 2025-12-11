// app.js
window.addEventListener('DOMContentLoaded', () => {
  // 네비게이션 공통
  document.querySelectorAll('[data-link]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.link;
      // 간단한 전환 연출: 검정 박스 안으로 들어가는 느낌
      document.body.animate(
        [
          { filter: 'brightness(1)', transform: 'scale(1)' },
          { filter: 'brightness(0)', transform: 'scale(.98)' }
        ],
        { duration: 250, easing: 'ease-out' }
      );
      setTimeout(() => {
        location.href = target;
      }, 240);
    });
  });
});