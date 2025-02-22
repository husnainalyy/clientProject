const navbarToggle = document.getElementById('navbar-toggle');
const mobileMenu = document.getElementById('mobile-menu');

navbarToggle.addEventListener('click', () => {
    // Toggle the 'hidden' class to show/hide the menu
    mobileMenu.classList.toggle('hidden');
});

let activeSlide = 1;
const totalSlides = 3;
const sliderTrack = document.getElementById('sliderTrack');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
    if (n < 1) n = totalSlides;
    if (n > totalSlides) n = 1;
    activeSlide = n;
    sliderTrack.style.transform = 'translateX(-' + (activeSlide - 1) * 100 + '%)';
    updateDots();
}

function prevSlide() {
    showSlide(activeSlide - 1);
}
function nextSlide() {
    showSlide(activeSlide + 1);
}
function goToSlide(n) {
    showSlide(n);
}

function updateDots() {
    dots.forEach((dot, index) => {
        if (index === activeSlide - 1) {
            dot.classList.remove('bg-gray-200');
            dot.classList.add('bg-[#FF4D8D]');
        } else {
            dot.classList.remove('bg-[#FF4D8D]');
            dot.classList.add('bg-gray-200');
        }
    });
}

// Initialize
updateDots();


document.addEventListener('DOMContentLoaded', function () {
    const navbarToggle = document.getElementById('navbar-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    navbarToggle.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
    });
});