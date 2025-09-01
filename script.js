// Clave usada en localStorage para guardar la preferencia
const STORAGE_KEY = 'theme';

// Botón para alternar
const btn = document.getElementById('themeToggle');

// Función para aplicar un tema
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);

  // Accesibilidad y aspecto del botón
  btn.setAttribute('aria-pressed', String(isDark));
  btn.textContent = isDark ? '☀️' : '🌙';
  btn.setAttribute(
    'aria-label',
    isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
  );
}

// Inicial: busca en localStorage o usa el que tenga el <body>
const saved = localStorage.getItem(STORAGE_KEY);
if (saved === 'dark' || saved === 'light') {
  applyTheme(saved);
} else {
  applyTheme(document.body.classList.contains('dark') ? 'dark' : 'light');
}

// Evento de click en el botón
btn.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem(STORAGE_KEY, next);
  applyTheme(next);
});