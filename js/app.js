// Заготовка для будущей логики: события, аналитика, подсказки
console.log('Cafe AR PoC loaded');

// Пример: отслеживание клика по CTA
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    console.log('Открыт сценарий:', card.querySelector('h2').textContent);
    // сюда можно добавить отправку в аналитику (Plausible, Umami и т.п.)
  });
});