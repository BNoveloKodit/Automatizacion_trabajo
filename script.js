// Slider simple para Beneficios / Contras / Ejemplos
const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const dotsContainer = document.getElementById("sliderDots");

let currentIndex = 0;

// Crear dots dinámicamente
slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.classList.add("slider-dot");
  if (index === currentIndex) dot.classList.add("active");
  dot.setAttribute("aria-label", slide.dataset.title || `Slide ${index + 1}`);
  dot.addEventListener("click", () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll(".slider-dot"));

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentIndex);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });
}

function goToSlide(index) {
  if (index < 0) {
    currentIndex = slides.length - 1;
  } else if (index >= slides.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }
  updateSlider();
}

prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

// Opcional: cambio automático cada 10 segundos
let autoSlide = setInterval(() => {
  goToSlide(currentIndex + 1);
}, 10000);

// Pausar auto-slide cuando el usuario interactúa
[prevBtn, nextBtn, ...dots].forEach((el) => {
  el.addEventListener("click", () => {
    clearInterval(autoSlide);
  });
});
