document.addEventListener("DOMContentLoaded", function(){



    const tabs = document.querySelectorAll('.slider__tabs-item');
    const lines = document.querySelectorAll('.slider__line-item');
    const titles = document.querySelectorAll('.slider__title');

    let currentIndex = 0;
    let timer;

    function activateSlide(index) {
        tabs.forEach(tab => tab.classList.remove('active'));
        lines.forEach(line => {
            line.classList.remove('active');
            const fill = line.querySelector('.slider__line-fill');
            fill.style.width = "0";
            fill.style.animation = "none";
            void fill.offsetWidth;
        });
        titles.forEach((title, i) => {
            title.classList.toggle('active', i === index);
        });

        tabs[index].classList.add('active');
        lines[index].classList.add('active');
        const activeFill = lines[index].querySelector('.slider__line-fill');
        activeFill.style.animation = "fill 5s linear forwards";

        currentIndex = index;
    }

    function nextSlide() {
    let nextIndex = (currentIndex + 1) % tabs.length;
    activateSlide(nextIndex);
    }

    function startSlider() {
    timer = setInterval(nextSlide, 5000);
    }

    function resetSlider() {
    clearInterval(timer);
    startSlider();
    }

    tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
        activateSlide(i);
        resetSlider();
    });
    });
    

    activateSlide(0);
    startSlider();




})