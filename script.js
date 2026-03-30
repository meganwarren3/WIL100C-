// hamburger menu //

const hMenu = document.querySelector('.hMenu');

const offScreenMenu = document.querySelector('.offScreenMenu');

hMenu.addEventListener('click', () => {
    hMenu.classList.toggle('active');
    offScreenMenu.classList.toggle('active');
})

// image carosel //
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.querySelector("#aboutArrows .prevArrow");
    const nextBtn = document.querySelector("#aboutArrows .nextArrow");
    let currentIndex = 0;

    function updateSlides() {
        slides.forEach(slide => {
            slide.classList.remove("active", "prev", "next", "hidden");
            slide.classList.add("hidden");
        });
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        const nextIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add("active");
        slides[prevIndex].classList.add("prev");
        slides[nextIndex].classList.add("next");
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
    });
    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlides();
    });

    updateSlides();
});