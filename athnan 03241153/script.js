let navbar = document.querySelector('.header .navbar');

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.add('active');
}

document.querySelector('#close-navbar').onclick = () =>{
    navbar.classList.remove('active');
}

window.onscroll = () =>{
    navbar.classList.remove('active');
}

document.querySelectorAll('.about .controls .control-btn').forEach(btn =>{
    btn.onclick = () =>{
        let src = btn.getAttribute('data-src');
        document.querySelector('.about .image-container .image').src = src;
    }
});

let slides = document.querySelectorAll('.book .slide');
let index = 0;

function next(){
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
}

function prev(){
    slides[index].classList.remove('active');
    index = (index - 1 + slides.length) % slides.length;
    slides[index].classList.add('active');
}

// Theme toggle: persist preference and respect OS preference
const themeBtn = document.getElementById('theme-btn');
const rootEl = document.documentElement;
const storedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

function applyTheme(theme){
    if(theme === 'dark'){
        rootEl.classList.add('dark');
        if(themeBtn){ themeBtn.classList.remove('fa-moon'); themeBtn.classList.add('fa-sun'); }
    }else{
        rootEl.classList.remove('dark');
        if(themeBtn){ themeBtn.classList.remove('fa-sun'); themeBtn.classList.add('fa-moon'); }
    }
}

// Initialize
if(storedTheme){
    applyTheme(storedTheme);
} else {
    applyTheme(prefersDark ? 'dark' : 'light');
}

themeBtn?.addEventListener('click', ()=>{
    const isDark = rootEl.classList.toggle('dark');
    const theme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    applyTheme(theme);
});

// Initialize Swiper for gallery (if Swiper is loaded)
function initGallerySwiper(){
    if(typeof Swiper === 'undefined') return;
    new Swiper('.gallery-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        spaceBetween: 24,
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
        },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        breakpoints: {
            0: { spaceBetween: 8 },
            640: { spaceBetween: 12 },
            992: { spaceBetween: 24 }
        }
    });
}

// run when DOM is ready
if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initGallerySwiper);
} else {
    initGallerySwiper();
}