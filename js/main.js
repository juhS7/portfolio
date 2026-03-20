
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}


const navLinks = document.querySelectorAll('.nav__link');

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu');

    navMenu.classList.remove('show-menu');
};
navLinks.forEach((n) => n.addEventListener('click', linkAction));


const skillsContents = document.getElementsByClassName('skills__content');
const skillsHeaders = document.querySelectorAll('.skills__header');

function toggleSkills() {

    for (let i = 0; i < skillsContents.length; i++) {
        if (skillsContents[i] !== this.parentNode) {
            skillsContents[i].className = 'skills__content skills__close';
        }
    }

    let itemClass = this.parentNode.className;
    if (itemClass === 'skills__content skills__close') {
        this.parentNode.className = 'skills__content skills__open';
    } else {
        this.parentNode.className = 'skills__content skills__close';
    }
}

skillsHeaders.forEach((el) => {
    el.addEventListener('click', toggleSkills);
});


const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target);

        if (target) {
            tabContents.forEach((tabContent) => {
                tabContent.classList.remove('qualification__active');
            });
            target.classList.add('qualification__active');

            tabs.forEach((tab) => {
                tab.classList.remove('qualification__active');
            });
            tab.classList.add('qualification__active');
        }
    });
});


const modalViews = document.querySelectorAll('.services__modal');
const modalBtns = document.querySelectorAll('.services__button');
const modalCloses = document.querySelectorAll('.services__modal-close');

let modal = function (modalClick) {
    modalViews[modalClick].classList.add('active-modal');
};

modalBtns.forEach((modalBtn, i) => {
    modalBtn.addEventListener('click', () => {
        modal(i);
    });
});

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove('active-modal');
        });
    });
});


let mixerPortfolio;
if (document.querySelector('.work__container')) {
    mixerPortfolio = mixitup('.work__container', {
        selectors: {
            target: '.work__card',
        },
        animation: {
            duration: 300,
        },
    });
}



const linkWork = document.querySelectorAll('.work__item');
function activeWork() {
    linkWork.forEach((l) => l.classList.remove('active-work'));
    this.classList.add('active-work');
}
linkWork.forEach((l) => l.addEventListener('click', activeWork));


const portPopup = document.querySelectorAll('.portfolio__popup');
const portBtns = document.querySelectorAll('.work__button');
const portCloses = document.querySelectorAll('.portfolio__popup-close');


function openPortPopup(clickedBtn) {

    const workCard = clickedBtn.closest('.work__card');
    if (!workCard) return;


    const workContainer = document.querySelector('.work__container');
    const allCards = Array.from(workContainer.querySelectorAll('.work__card'));
    const cardIndex = allCards.indexOf(workCard);


    portPopup.forEach((popup) => popup.classList.remove('portfolio__popup-open'));


    if (cardIndex !== -1 && portPopup[cardIndex]) {
        portPopup[cardIndex].classList.add('portfolio__popup-open');
    }
}


portBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
        event.preventDefault(); 
        openPortPopup(btn);
    });
});


portCloses.forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => {
        portPopup.forEach((popup) => {
            popup.classList.remove('portfolio__popup-open');
        });
    });
});


portPopup.forEach((popup) => {
    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.classList.remove('portfolio__popup-open');
        }
    });
});

const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58; 
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav__menu a[href*=${sectionId}]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);


function scrollHeader() {
    const nav = document.getElementById('header');
    if (this.scrollY >= 80) {
        nav.classList.add('scroll-header');
    } else {
        nav.classList.remove('scroll-header');
    }
}
window.addEventListener('scroll', scrollHeader);


function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    if (this.scrollY >= 560) {
        scrollUp.classList.add('show-scroll');
    } else {
        scrollUp.classList.remove('show-scroll');
    }
}
window.addEventListener('scroll', scrollUp);


let slideIndex = 1;
if (document.getElementsByClassName('mySlides').length > 0) {
    showSlides(slideIndex);
}

function plusSlides(n) {
    showSlides((slideIndex += n));
}

function currentSlide(n) {
    showSlides((slideIndex = n));
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName('mySlides');
    let dots = document.getElementsByClassName('dot');
    if (!slides.length) return;
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(' active', '');
    }
    slides[slideIndex - 1].style.display = 'block';
    dots[slideIndex - 1].className += ' active';
}