const rotators = document.querySelectorAll('.rotator');

rotators.forEach((rotator) => {
    const cases = rotator.querySelectorAll('.rotator__case');
    let current = 0;

    setInterval(() => {
        cases[current].classList.remove('rotator__case_active');
        current = (current + 1) % cases.length;
        cases[current].classList.add('rotator__case_active');
    }, 1000);
});