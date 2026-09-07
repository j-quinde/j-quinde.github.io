const swiper = new Swiper('.mySwiper', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        type: 'fraction',
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

const navItems = document.querySelectorAll("nav a");
navItems.forEach(item => {
    item.addEventListener('click', function () {
        const itemActive = document.querySelector('nav a.active');
        if (itemActive) {
            itemActive.classList.remove('active');
        }
        item.classList.add('active');
    });
});
