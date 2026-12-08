document.querySelectorAll('[data-screen]').forEach(button => {
  button.addEventListener('click', () => {
    const screen = document.querySelector('#app-screen');
    if (!screen) return;
    screen.src = button.dataset.screen;
    screen.alt = `${button.textContent.trim()} — Clavis`;
    document.querySelectorAll('[data-screen]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
