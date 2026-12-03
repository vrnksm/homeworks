const reveals = document.querySelectorAll('.reveal');

function isVisible(element) {
    const { top, bottom } = element.getBoundingClientRect();
    return bottom > 0 && top < window.innerHeight;
}

function checkReveal() {
    reveals.forEach((element) => {
        if (isVisible(element)) {
            element.classList.add('reveal_active');
        } else {
            element.classList.remove('reveal_active');
        }
    });
}

window.addEventListener('scroll', checkReveal);
checkReveal();
