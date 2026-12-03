const book = document.getElementById('book');

function setupControl(selector, activeClass, applyChange) {
    const buttons = document.querySelectorAll(selector);

    buttons.forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();

            buttons.forEach((item) => item.classList.remove(activeClass));
            button.classList.add(activeClass);

            applyChange(button);
        });
    });
}

// Размер шрифта
setupControl('.font-size', 'font-size_active', (button) => {
    book.classList.remove('book_fs-small', 'book_fs-big');

    const size = button.dataset.size;
    if (size) {
        book.classList.add(`book_fs-${size}`);
    }
});

// Цвет текста
setupControl('.book__control_color .color', 'color_active', (button) => {
    book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');
    book.classList.add(`book_color-${button.dataset.textColor}`);
});

// Цвет фона
setupControl('.book__control_background .color', 'color_active', (button) => {
    book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');
    book.classList.add(`book_bg-${button.dataset.bgColor}`);
});