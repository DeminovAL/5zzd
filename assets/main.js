'use strict';

document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#primary-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const quoteForm = document.querySelector('#quote-form');
const telegramLink = document.querySelector('.telegram-link').href;
quoteForm.hidden = false;

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const car = quoteForm.elements.namedItem('car');
  const job = quoteForm.elements.namedItem('job');
  if (!car.value.trim() || !job.value.trim()) {
    const field = car.value.trim() ? job : car;
    field.setCustomValidity('Заполните это поле.');
    field.reportValidity();
    return;
  }
  const engine = quoteForm.elements.namedItem('engine').value.trim();
  const vehicle = [car.value.trim(), engine].filter(Boolean).join(', ');
  const message = `Здравствуйте! Хочу уточнить стоимость работ.\n\nАвтомобиль: ${vehicle}\nЗадача: ${job.value.trim()}`;
  const destination = new URL(telegramLink);
  destination.searchParams.set('text', message);
  window.location.assign(destination.href);
});

quoteForm.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
});

document.querySelectorAll('[data-car]').forEach((link) => {
  link.addEventListener('click', () => {
    const field = quoteForm.elements.namedItem('car');
    if (!field.value.trim()) field.value = link.dataset.car;
  });
});
