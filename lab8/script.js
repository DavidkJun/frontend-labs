// Бургер-меню: відкриває/закриває список пунктів на вузьких екранах
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

// Слайдер: перемикання крапками і автопрокрутка кожні 6 секунд
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slider__dots button");
let current = 0;

function show(index) {
  slides[current].classList.remove("is-active");
  dots[current].classList.remove("is-active");
  current = index;
  slides[current].classList.add("is-active");
  dots[current].classList.add("is-active");
}

let timer = setInterval(() => show((current + 1) % slides.length), 6000);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    show(i);
    // після ручного вибору відлік починається спочатку
    clearInterval(timer);
    timer = setInterval(() => show((current + 1) % slides.length), 6000);
  });
});
