/**
 * Marca ligera de sesión para el nav (la sesión real vive en Supabase Auth;
 * este marcador solo evita cargar el SDK en páginas públicas).
 */
const KEY = 'culturapp_session';

function getMarker() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const slot = document.querySelector('[data-session]');
  const session = getMarker();
  if (!slot || !session) return;

  slot.innerHTML = '';
  const label = document.createElement('span');
  label.textContent = session.name;
  if (session.role === 'admin') label.textContent += ' (admin)';
  const out = document.createElement('a');
  out.href = '#';
  out.textContent = 'Salir';
  out.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem(KEY);
    // Limpia también el token de Supabase si existe
    Object.keys(localStorage)
      .filter((k) => k.startsWith('sb-'))
      .forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  });
  slot.append(label, ' · ', out);
});
