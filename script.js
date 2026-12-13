const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "關閉導覽選單" : "開啟導覽選單");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟導覽選單");
  });
});

const toast = document.querySelector(".toast");
const addToCartButton = document.querySelector(".add-to-cart");
let toastTimeout;

addToCartButton.addEventListener("click", () => {
  toast.textContent = "喵！已把原野嚴選好蛋加入清單。";
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
});

const catVideoFrame = document.querySelector(".cat-video-frame");
const catVideo = catVideoFrame.querySelector("video");
let videoFallbackTimeout;

const showVideoFallback = () => {
  catVideoFrame.classList.add("is-fallback");
};

catVideo.addEventListener("error", showVideoFallback);
catVideo.addEventListener("loadeddata", () => {
  window.clearTimeout(videoFallbackTimeout);
  catVideoFrame.classList.remove("is-fallback");
});
videoFallbackTimeout = window.setTimeout(() => {
  if (catVideo.readyState === 0 && catVideo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
    showVideoFallback();
  }
}, 8000);
