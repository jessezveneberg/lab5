// 1. Поміняти місцями тексти блоків 1 і 2 (лише після кліку)
function swapTexts() {
    const block1 = document.querySelector('.block-1');
    const block2 = document.querySelector('.block-2');

    if (!block1 || !block2) {
        console.warn('Не знайдено блоки .block-1 або .block-2');
        return;
    }

    const temp = block1.innerHTML;
    block1.innerHTML = block2.innerHTML;
    block2.innerHTML = temp;
}

// 2. Площа овала
function calculateOvalArea(a, b) {
    return Math.PI * a * b;
}

// 3. Обробка натурального числа
function processNaturalNumber() {
    let input = prompt("Введіть натуральне число:");
    if (input === null) return;

    const number = parseInt(input.trim(), 10);
    if (isNaN(number) || number <= 0) {
        alert("Будь ласка, введіть дійсне натуральне число!");
        return;
    }

    const savedData = getCookie('userNumber');
    if (savedData) {
        const confirmDelete = confirm(`Знайдено збережене число: ${savedData}. Видалити?`);
        if (confirmDelete) {
            deleteCookie('userNumber');
            alert("Старі дані видалено.");
        } else {
            alert(`Використовується збережене число: ${savedData}`);
            return; // не обчислюємо повторно
        }
    }

    // Обчислюємо дільники
    const divisors = [];
    for (let i = 1; i <= number; i++) {
        if (number % i === 0) divisors.push(i);
    }

    const block3 = document.querySelector('.block-3');
    if (block3) {
        block3.innerHTML = `<h3>Дільники числа ${number}:</h3><p>${divisors.join(', ')}</p>`;
        setCookie('userNumber', number, 7);
    }
}

// 4. Вирівнювання по правому краю
function setupMouseoverAlignment() {
    const block1 = document.querySelector('.block-1');
    const block2 = document.querySelector('.block-2');
    
    if (!block1 || !block2) return;

    // Відновлюємо збережене вирівнювання
    const savedAlign = localStorage.getItem('blockAlignment');
    if (savedAlign === 'right') {
        block1.style.textAlign = 'right';
        block2.style.textAlign = 'right';
    }

    const alignBlocks = () => {
        block1.style.textAlign = 'right';
        block2.style.textAlign = 'right';
        localStorage.setItem('blockAlignment', 'right');
    };

    block1.addEventListener('mouseenter', alignBlocks);
    block2.addEventListener('mouseenter', alignBlocks);
}

// 5. Створення ненумерованого списку (лише один раз)
function createUnorderedList() {
    // Перевіряємо, чи список вже існує
    if (document.getElementById('listContainer')) return;

    const listContainer = document.createElement('div');
    listContainer.id = 'listContainer';
    listContainer.innerHTML = `
        <h3>Ненумерований список</h3>
        <ul id="dynamicList"></ul>
        <div style="margin-top:10px;">
            <button id="addButton">Додати пункт</button>
            <button id="deleteButton">Видалити список</button>
            <button id="resetButton">Перезавантажити</button>
        </div>
    `;
    document.body.appendChild(listContainer);

    const list = document.getElementById('dynamicList');
    const addButton = document.getElementById('addButton');
    const deleteButton = document.getElementById('deleteButton');
    const resetButton = document.getElementById('resetButton');

    // Завантажуємо з localStorage
    const savedList = localStorage.getItem('dynamicList');
    if (savedList) {
        try {
            const items = JSON.parse(savedList);
            items.forEach(text => {
                const li = document.createElement('li');
                li.textContent = text;
                list.appendChild(li);
            });
        } catch (e) {
            console.error('Помилка завантаження списку:', e);
        }
    }

    addButton.onclick = () => {
        const text = prompt("Введіть текст пункту:");
        if (text) {
            const li = document.createElement('li');
            li.textContent = text;
            list.appendChild(li);
            saveListToStorage();
        }
    };

    deleteButton.onclick = () => {
        list.innerHTML = '';
        localStorage.removeItem('dynamicList');
    };

    resetButton.onclick = () => location.reload();
}

function saveListToStorage() {
    const list = document.getElementById('dynamicList');
    if (!list) return;
    const items = Array.from(list.children).map(li => li.textContent);
    localStorage.setItem('dynamicList', JSON.stringify(items));
}

// Допоміжні функції для cookies
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
    return document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith(name + '='))?.split('=')[1] || null;
}

function deleteCookie(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

// 6. Демо-функція для кнопки "Створити список"
function createDemoList() {
    createUnorderedList();
}

// Ініціалізація при завантаженні
document.addEventListener('DOMContentLoaded', () => {
    // ❌ ВИДАЛЕНо автоматичний виклик swapTexts() — він має працювати лише після кліку
    // swapTexts(); ← ЦЕ БУЛО ПОМИЛКОВО

    // ✅ Налаштовуємо лише взаємодію
    setupMouseoverAlignment();
    // createUnorderedList(); ← не створюємо автоматично

    // Для тесту: виводимо площу овала в консоль
    console.log("Тест: площа овала (a=5, b=3) =", calculateOvalArea(5, 3).toFixed(2));
});