// ---------- Завдання 1: перевірка форми регулярними виразами ----------

// Т — текст (літери), Ч — число (цифри). Шаблони — рядки 1, 3, 6, 8, 10 Таблиці 2.
const fields = [
  { id: 'pib', label: 'ПІБ', pattern: /^[A-ZА-ЯҐЄІЇ][a-zа-яґєії'ʼ’]+(-[A-ZА-ЯҐЄІЇ][a-zа-яґєії'ʼ’]+)? [A-ZА-ЯҐЄІЇ]\.\s?[A-ZА-ЯҐЄІЇ]\.$/ },
  { id: 'group', label: 'Група', pattern: /^[A-ZА-ЯҐЄІЇ]{2}-\d{2}$/ },
  { id: 'faculty', label: 'Факультет', pattern: /^[A-ZА-ЯҐЄІЇ]{2,6}$/ },
  { id: 'address', label: 'Адреса', pattern: /^м\. \d+$/ },
  { id: 'telegram', label: 'Telegram', pattern: /^@[A-Za-z]+_[A-Za-z]+$/ },
];

const form = document.getElementById('student-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let allValid = true;
  for (const field of fields) {
    const input = document.getElementById(field.id);
    const valid = field.pattern.test(input.value.trim());
    input.closest('.field').classList.toggle('invalid', !valid);
    if (!valid) allValid = false;
  }

  if (allValid) showData();
});

function showData() {
  const win = window.open('', 'lab5-data', 'width=420,height=380');
  const doc = win.document;

  const style = doc.createElement('style');
  style.textContent =
    'body{font-family:system-ui,sans-serif;margin:24px;color:#222}' +
    'h1{font-size:1.3rem;margin-top:0}' +
    'dt{font-weight:700;margin-top:8px}dd{margin:0}';
  doc.head.replaceChildren(style);
  doc.title = 'Введені дані';

  const heading = doc.createElement('h1');
  heading.textContent = 'Введені дані';
  const list = doc.createElement('dl');
  for (const field of fields) {
    const dt = doc.createElement('dt');
    dt.textContent = field.label;
    const dd = doc.createElement('dd');
    // textContent, а не innerHTML: введений текст не стане розміткою у новому вікні
    dd.textContent = document.getElementById(field.id).value.trim();
    list.append(dt, dd);
  }
  doc.body.replaceChildren(heading, list);
  win.focus();
}

// ---------- Завдання 2: таблиця 6×6 і події миші ----------

const SIZE = 6;
const VARIANT = 30;

const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

for (let row = 0; row < SIZE; row++) {
  const tr = grid.insertRow();
  for (let col = 0; col < SIZE; col++) {
    const td = tr.insertCell();
    td.textContent = row * SIZE + col + 1;
  }
}

const target = grid.rows[Math.floor((VARIANT - 1) / SIZE)].cells[(VARIANT - 1) % SIZE];
target.classList.add('target');

function randomColor() {
  return '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
}

target.addEventListener('mouseover', () => {
  target.style.backgroundColor = randomColor();
});

// click і dblclick беруть той самий колір з палітри, тому два click,
// що браузер генерує перед dblclick, не дають іншого результату.
target.addEventListener('click', () => {
  target.style.backgroundColor = palette.value;
});

// Варіант 10: клітинки вибраного рядка, починаючи з обраної, через одну.
grid.addEventListener('dblclick', (event) => {
  const cell = event.target.closest('td');
  if (!cell) return;
  const cells = cell.parentElement.cells;
  for (let i = cell.cellIndex; i < cells.length; i += 2) {
    cells[i].style.backgroundColor = palette.value;
  }
});
