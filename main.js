//  AOS (Animate On Scroll) 
AOS.init({
    duration: 1000,
    once: true
});


// 2. (Portfolio Filter)
const filters = document.querySelectorAll(".portfolio-filters li");
const items = document.querySelectorAll(".portfolio-item");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(el => el.classList.remove("filter-active"));
        filter.classList.add("filter-active");

        const value = filter.getAttribute("data-filter");

        items.forEach(item => {

            if (value === "all" || item.classList.contains(value)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";;
            }

        });

    });

});


// 3. (FAQ Accordion)
const allFaqElements = document.querySelectorAll('.faq-card');

allFaqElements.forEach(singleBox => {
    const trigger = singleBox.querySelector('.faq-btn');

    trigger.addEventListener('click', () => {

        allFaqElements.forEach(item => {
            if (item !== singleBox) item.classList.remove('is-active');
        });

        singleBox.classList.toggle('is-active');
    });
});

// 4.  (Swiper Slider)
new Swiper('.clients-slider', {
    speed: 400,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
        clickable: true
    },
    breakpoints: {
        320: { slidesPerView: 2, spaceBetween: 40 },
        480: { slidesPerView: 3, spaceBetween: 60 },
        640: { slidesPerView: 4, spaceBetween: 80 },
        992: { slidesPerView: 6, spaceBetween: 120 }
    }
});


// 5. (Back to Top Button)
const backToTop = document.querySelector('.back-to-top');

    if (backToTop) {
        const toggleBacktotop = () => {
            if (window.scrollY > 100) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        };

       
        window.addEventListener('load', toggleBacktotop);
        window.onscroll = () => { toggleBacktotop(); };

       
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }