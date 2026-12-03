const title = document.getElementById('poll__title');
const answers = document.getElementById('poll__answers');

const xhr = new XMLHttpRequest();
xhr.open('GET', 'http://localhost:3333/poll');

xhr.addEventListener('readystatechange', () => {
    if (xhr.readyState === xhr.DONE && xhr.status === 200) {
        const poll = JSON.parse(xhr.responseText);

        title.textContent = poll.data.title;

        poll.data.answers.forEach((answer) => {
            const button = document.createElement('button');
            button.className = 'poll__answer';
            button.textContent = answer;

            button.addEventListener('click', () => {
                alert('Спасибо, ваш голос засчитан!');
            });

            answers.appendChild(button);
        });
    }
});

xhr.send();