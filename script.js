let index = 0;

function nextSlide() {
  const slides = document.querySelectorAll(".slide");
  const slider = document.querySelector(".slider-container");

  index = (index + 1) % slides.length;

  slider.style.transform = `translateX(-${index * 100}%)`;
}

// Ganti gambar tiap 6 detik (lebih slow dan halus)
setInterval(nextSlide, 6000);
