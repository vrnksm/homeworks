const form = document.getElementById('form');
const progress = document.getElementById('progress');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'http://localhost:3333/upload');

    xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
            progress.value = e.loaded / e.total;
        }
    });

    xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
            progress.value = 1;
        } else {
            alert('Ошибка загрузки: ' + xhr.status);
        }
    });

    xhr.addEventListener('error', () => {
        alert('Не удалось отправить файл. Запущен ли сервер?');
    });

    xhr.send(formData);
});