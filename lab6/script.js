// Варіант 30 → рядок 10 таблиці 1 → поля: picture, cell, city, email, coordinates
const API_URL = 'https://randomuser.me/api/?results=5';

const button = document.getElementById('load');
const statusEl = document.getElementById('status');
const usersEl = document.getElementById('users');

function createCard(user) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = user.picture.large;
  img.alt = 'Фото користувача';
  card.append(img);

  const { latitude, longitude } = user.location.coordinates;
  const fields = [
    ['Cell', user.cell],
    ['City', user.location.city],
    ['E-mail', user.email],
    ['Coordinates', `${latitude}, ${longitude}`],
  ];

  const list = document.createElement('dl');
  for (const [label, value] of fields) {
    const dt = document.createElement('dt');
    dt.textContent = label + ':';
    const dd = document.createElement('dd');
    dd.textContent = value;
    list.append(dt, dd);
  }
  card.append(list);

  return card;
}

button.addEventListener('click', () => {
  button.disabled = true;
  statusEl.className = 'status';
  statusEl.textContent = 'loading...';

  fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      usersEl.replaceChildren(...data.results.map(createCard));
      statusEl.textContent = 'success!';
    })
    .catch((error) => {
      statusEl.className = 'status error';
      statusEl.textContent = `Помилка завантаження: ${error.message}`;
    })
    .finally(() => {
      button.disabled = false;
    });
});
