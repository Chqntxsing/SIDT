
document.addEventListener('DOMContentLoaded', () => {
    // --- Carousel Logic ---
    const carousel = document.getElementById('carousel');
    const carouselInner = document.getElementById('carousel-inner');
    const prevButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');

    if (carousel && carouselInner && prevButton && nextButton) {
        const slides = carouselInner.children;
        let currentIndex = 0;
        const totalSlides = slides.length;

        const updateCarousel = () => {
            const slideWidth = carousel.clientWidth; // Get current width of carousel viewport
            carouselInner.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        };

        // Recalculate and update on window resize
        window.addEventListener('resize', updateCarousel);

        prevButton.addEventListener('click', () => {
            currentIndex = (currentIndex === 0) ? totalSlides - 1 : currentIndex - 1;
            updateCarousel();
        });

        nextButton.addEventListener('click', () => {
            currentIndex = (currentIndex === totalSlides - 1) ? 0 : currentIndex + 1;
            updateCarousel();
        });

        // Initialize carousel position
        updateCarousel(); 
    }
});