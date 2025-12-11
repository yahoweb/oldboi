// Intro logic: typewriter OR ko→en swap (auto-detect), then show Play.
// Play -> synopsis.html

window.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector(".screen");
  const playButton = document.getElementById("playButton");
  if (!root || !playButton) return;

  const TYPING_SPEED = 200;     // ms/char
  const EN_SWAP_DELAY = 1200;   // ko→en 전환 시작
  const BTN_DELAY_AFTER = 900;  // 전환 후 버튼 등장

  const titleEl = document.getElementById("titleText"); // 타자 효과 모드
  const ko = document.querySelector(".title-layer.ko"); // 레이어 전환 모드
  const en = document.querySelector(".title-layer.en");

  // 1) 타자 효과 모드
  if (titleEl) {
    const full = titleEl.textContent || "";
    titleEl.textContent = "";
    let i = 0;
    (function typeEffect() {
      if (i < full.length) {
        titleEl.textContent += full.charAt(i++);
        setTimeout(typeEffect, TYPING_SPEED);
      } else {
        showPlayButton();
      }
    })();
  }
  // 2) 레이어 전환 모드
  else if (ko && en) {
    setTimeout(() => {
      root.classList.add("show-en");
      ko.setAttribute("aria-hidden", "true");
      en.setAttribute("aria-hidden", "false");
    }, EN_SWAP_DELAY);

    setTimeout(showPlayButton, EN_SWAP_DELAY + BTN_DELAY_AFTER);
  }
  // 3) 아무 연출 요소 없으면 즉시 버튼
  else {
    showPlayButton();
  }

  function showPlayButton() {
    playButton.hidden = false;
    root.classList.add("show-button");
  }

  // (선택) 클릭 사운드: click.mp3가 있을 때만 시도
  async function playClickSound() {
    try {
      const audio = new Audio("./click.mp3");
      await audio.play();
    } catch (_) {}
  }

  // 단일 클릭 핸들러: 애니메이션 → synopsis.html 이동
  playButton.addEventListener("click", async () => {
    playButton.animate(
      [{ transform: "scale(1)" }, { transform: "scale(0.985)" }, { transform: "scale(1)" }],
      { duration: 160, easing: "ease-out" }
    );
    await playClickSound();
    setTimeout(() => {
      location.href = "./synopsis.html";   // ✅ 줄거리 페이지로
    }, 200);
  });
});