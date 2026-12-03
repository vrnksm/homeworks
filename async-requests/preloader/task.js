const loader = document.getElementById('loader');
const items = document.getElementById('items');

const xhr = new XMLHttpRequest();
xhr.open('GET', 'http://localhost:3333/slow-get-courses');

xhr.addEventListener('readystatechange', () => {
    if (xhr.readyState === xhr.DONE) {
        loader.classList.remove('loader_active');

        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            const valutes = data.response.Valute;

            for (const code in valutes) {
                const valute = valutes[code];
                items.insertAdjacentHTML('beforeend', `
                    <div class="item">
                        <div class="item__code">${valute.CharCode}</div>
                        <div class="item__value">${valute.Value}</div>
                        <div class="item__currency">руб.</div>
                    </div>
                `);
            }
        }
    }
});

xhr.send();