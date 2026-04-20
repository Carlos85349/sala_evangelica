document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("verseSlider");
    const slides = slider.children;
    const totalSlides = slides.length;

    let index = 0;

    setInterval(() => {
        index++;

        if (index >= totalSlides) {
            index = 0;
            slider.scrollTo({ left: 0, behavior: "smooth" });
        } else {
            slider.scrollTo({
                left: slider.clientWidth * index,
                behavior: "smooth"
            });
        }
    }, 4000); // ⏱️ cada 4 segundos
});