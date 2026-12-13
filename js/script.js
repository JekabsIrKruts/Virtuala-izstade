const gallery = document.querySelector("[data-gallery]");

if (gallery) {
  const slides = gallery.querySelectorAll(".gallery-frame");
  const counter = gallery.querySelector("[data-count]");
  const galleryTitle = gallery.querySelector("[data-gallery-title]");
  const previousButton = gallery.querySelector("[data-prev]");
  const nextButton = gallery.querySelector("[data-next]");
  const autoScrollButton = gallery.querySelector("[data-toggle-autoscroll]");
  let currentIndex = 0;
  let autoScroll;
  let isAutoScrollOn = true;

  function showImage(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentIndex;
    });

    counter.textContent = `${currentIndex + 1} / ${slides.length}`;
    galleryTitle.textContent = slides[currentIndex].dataset.title;
  }

  function startAutoScroll() {
    clearInterval(autoScroll);
    if (!isAutoScrollOn) return;

    autoScroll = setInterval(() => {
      showImage(currentIndex + 1);
    }, 5000);
  }

  function updateAutoScrollButton() {
    autoScrollButton.setAttribute("aria-pressed", String(isAutoScrollOn));
    autoScrollButton.textContent = isAutoScrollOn
      ? "\u0041ptur\u0113t autom\u0101tisko p\u0101rsl\u0113g\u0161anu"
      : "\u0049esl\u0113gt autom\u0101tisko p\u0101rsl\u0113g\u0161anu";
  }

  previousButton.addEventListener("click", () => {
    showImage(currentIndex - 1);
    startAutoScroll();
  });

  nextButton.addEventListener("click", () => {
    showImage(currentIndex + 1);
    startAutoScroll();
  });

  autoScrollButton.addEventListener("click", () => {
    isAutoScrollOn = !isAutoScrollOn;
    updateAutoScrollButton();
    startAutoScroll();
  });

  showImage(0);
  updateAutoScrollButton();
  startAutoScroll();
}
