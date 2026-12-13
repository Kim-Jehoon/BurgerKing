// .left-swiper 요소를 대상으로 Swiper 인스턴스 생성 및 옵션 설정
const leftSwiper = new Swiper('.left-swiper', {
  autoplay: {
    delay: 4000, // (4000ms = 4초)
    disableOnInteraction: false // 사용자가 건드려도 autoplay 유지
  },
  loop: true, // 마지막 슬라이드에서 첫 번째 슬라이드로 자연스럽게 이어지도록 무한 반복 설정
  
  // 페이지네이션(하단 점 네비게이션) 설정
  pagination: {
    el: '.left-swiper .swiper-pagination', // 페이지네이션 버튼이 생성될 HTML 요소 지정
    clickable: true // 사용자가 점(bullet)을 클릭했을 때 해당 슬라이드로 바로 이동 가능하도록 설정
  }
});

// 왼쪽 노티스 정지/재생 버튼 제어 기능
const autoplayBtn = document.querySelector('.swiper-autoplay-button');

// 버튼과 자동 재생 기능이 존재하는지 확인
if (autoplayBtn && leftSwiper.autoplay) {
  autoplayBtn.addEventListener('click', function () {

    if (leftSwiper.autoplay.running) {
      leftSwiper.autoplay.stop(); // 자동 재생 정지
      autoplayBtn.classList.add('paused'); // 재생 아이콘으로 변경
      autoplayBtn.setAttribute('aria-label', '슬라이드 자동 재생 시작');

    } else {
      leftSwiper.autoplay.start(); // 자동 재생 시작
      autoplayBtn.classList.remove('paused'); // 정지 아이콘으로 변경
      autoplayBtn.setAttribute('aria-label', '슬라이드 자동 재생 정지');
    }
  });
}

// guide 섹션 스와이퍼 설정
const guideSwiper = new Swiper('.guide-swiper', {
  autoplay: {
    delay: 2000,
    disableOnInteraction: false
  },
  loop: true,
  pagination: {
    el: '.guide-swiper .swiper-pagination',
    clickable: true
  }
});

// APP 섹션 스마트폰 화면 (세로 스크롤 + 가로 스와이프 분리 제어)
document.addEventListener("DOMContentLoaded", function () {
  const screenEl = document.querySelector("#body_layout .app .inner .app-box .left .screen");
  const imgEls = document.querySelectorAll("#body_layout .app .inner .app-box .left .screen img");
  if (!screenEl || imgEls.length === 0) return;

  const slideWidth = 232; // 이미지 한 장 너비
  const scrollUpY = -120; // 위로 스크롤할 높이

  let slideIndex = 0; // 현재 보여줄 이미지 번호 (0, 1, 2)
  let isScrolled = false; // 현재 이미지가 위로 스크롤된 상태인지 여부

  setInterval(function () {
    const currentImg = imgEls[slideIndex];

    if (!isScrolled) {
      // 1단계: 현재 이미지(imgEls[slideIndex])만 위로 세로 스크롤
      currentImg.style.transition = "transform 0.8s";
      currentImg.style.transform = `translateY(${scrollUpY}px)`;
      isScrolled = true;
    } else {
      // 2단계: 위로 스크롤 끝난 뒤 이동
      if (slideIndex < imgEls.length - 1) {
        // 1 -> 2, 2 -> 3: 대각선 없이 가로 스와이프
        const prevIndex = slideIndex;
        slideIndex = slideIndex + 1;

        screenEl.style.transition = "transform 0.6s";
        screenEl.style.transform = `translateX(${-slideWidth * slideIndex}px)`;
        isScrolled = false;

        // 스와이프가 끝난 뒤(0.6초 후) 지나간 이전 이미지의 세로 위치 원복
        setTimeout(function () {
          imgEls[prevIndex].style.transition = "none";
          imgEls[prevIndex].style.transform = "translateY(0)";
        }, 600);
      } else {
        // 3 -> 1: 스와이프 없이 '뚝' 끊어서 첫 화면으로 즉시 복귀
        screenEl.style.transition = "none";
        screenEl.style.transform = "translateX(0px)";

        currentImg.style.transition = "none";
        currentImg.style.transform = "translateY(0px)";

        slideIndex = 0;
        isScrolled = false;
      }
    }
  }, 1500);
});

// ========================================================
// TO-TOP
// ========================================================

// GSAP 스크롤 이동 플러그인 등록
gsap.registerPlugin(ScrollToPlugin);

// TO-TOP 버튼 선택
const totopEl = document.querySelector('#body_layout .to-top');

if (totopEl) {

  // 현재 스크롤 위치에 따른 버튼 표시 상태 저장
  let isVisible = window.scrollY > 500;

  // 페이지 로딩 시 버튼 초기 상태 설정
  gsap.set(totopEl, {
    autoAlpha: isVisible ? 1 : 0,
    pointerEvents: isVisible ? 'auto' : 'none'
  });

  // 스크롤 위치에 따른 버튼 표시 및 숨김 처리
  function updateTotop() {
    const shouldShow = window.scrollY > 500;

    // 기존 표시 상태와 동일하면 애니메이션 실행 생략
    if (isVisible === shouldShow) return;

    // 현재 표시 상태 업데이트
    isVisible = shouldShow;

    // 버튼이 제자리에서 부드럽게 나타나거나 사라지도록 설정
    gsap.to(totopEl, {
      duration: 0.4,
      autoAlpha: isVisible ? 1 : 0,
      pointerEvents: isVisible ? 'auto' : 'none',
      overwrite: 'auto'
    });
  }

  // 스크롤 이벤트 실행 횟수 제한 (0.3초 간격)
  window.addEventListener('scroll', _.throttle(updateTotop, 300));

  // 버튼 클릭 시 페이지 최상단으로 부드럽게 이동
  totopEl.addEventListener('click', function () {
    gsap.to(window, {
      duration: 0.1,
      scrollTo: 0
    });
  });
}