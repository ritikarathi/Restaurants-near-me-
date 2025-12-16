
const searchInput = document.getElementById('search');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('keyup', () => {
  const value = searchInput.value.toLowerCase();
  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    card.style.display = name.includes(value) ? 'block' : 'none';
  });
});