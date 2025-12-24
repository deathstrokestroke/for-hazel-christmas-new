const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

// timing for each slide (milliseconds)
const slideTimings = [
  6000, // Slide 1
  14000, // Slide 2 (longer for reading)
  9000, // Slide 3
  12000 // Slide 4
];

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide() {
  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = slides.length - 1; // stop at last slide
    return;
  }

  showSlide(currentSlide);

  setTimeout(nextSlide, slideTimings[currentSlide]);
}

// start
showSlide(0);
setTimeout(nextSlide, slideTimings[0]);
