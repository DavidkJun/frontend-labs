// Завдання 1. Варіант 30: номер елемента = (30 mod 10) + 1 = 1.
// 1-й елемент сторінки — <h1>, його беремо через getElementById();
// наступний, 2-й — <h2> з ПІБ, його беремо через querySelector().
// Кожен клік перемикає елемент між двома наборами кольорів (як у прикладі методички).

const firstElement = document.getElementById('first-element');
const secondElement = document.querySelector('h2');

const SCHEME_A = { background: '#1f3fd1', text: '#ffffff' };
const SCHEME_B = { background: '#2fd34a', text: '#111111' };

function toggleColors(element, firstScheme, secondScheme) {
  const useFirst = element.dataset.scheme !== 'first';
  const scheme = useFirst ? firstScheme : secondScheme;
  element.style.backgroundColor = scheme.background;
  element.style.color = scheme.text;
  element.dataset.scheme = useFirst ? 'first' : 'second';
}

firstElement.addEventListener('click', () => toggleColors(firstElement, SCHEME_A, SCHEME_B));
secondElement.addEventListener('click', () => toggleColors(secondElement, SCHEME_B, SCHEME_A));

// Завдання 2. Кнопки під зображенням: додати, збільшити, зменшити, видалити.

const cityLink = document.getElementById('city-link');
const addButton = document.getElementById('add-photo');
const zoomInButton = document.getElementById('zoom-in');
const zoomOutButton = document.getElementById('zoom-out');
const removeButton = document.getElementById('remove-photo');

const STEP = 80;
const MIN_WIDTH = 160;
let photoWidth = 640;

function getPhoto() {
  return document.getElementById('city-photo');
}

function maxWidth() {
  return cityLink.parentElement.clientWidth;
}

// Кнопки, які зараз не мають сенсу, вимикаємо: не можна видалити чи масштабувати фото, якого немає,
// і не можна додати друге, поки є перше.
function updateButtons() {
  const photo = getPhoto();
  addButton.disabled = photo !== null;
  removeButton.disabled = photo === null;
  zoomInButton.disabled = photo === null || photoWidth >= maxWidth();
  zoomOutButton.disabled = photo === null || photoWidth <= MIN_WIDTH;
}

function setWidth(width) {
  photoWidth = Math.max(MIN_WIDTH, Math.min(width, maxWidth()));
  getPhoto().style.width = photoWidth + 'px';
  updateButtons();
}

addButton.addEventListener('click', () => {
  const photo = document.createElement('img');
  photo.id = 'city-photo';
  photo.src = 'img/kyiv.jpg';
  photo.alt = 'Київ: Володимирський собор і дахи центру міста';
  photo.width = 640;
  photo.height = 480;
  cityLink.appendChild(photo);
  setWidth(640);
});

zoomInButton.addEventListener('click', () => setWidth(photoWidth + STEP));
zoomOutButton.addEventListener('click', () => setWidth(photoWidth - STEP));

removeButton.addEventListener('click', () => {
  getPhoto().remove();
  updateButtons();
});

updateButtons();
