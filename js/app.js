// Démarrage et navigation entre les pages.
import { hideGoose, placeGoose, say } from './goose.js';
import { closeTooltip, pick } from './ui.js';
import * as views from './views.js';

const ROUTES = {
  '': [views.home, 'Poopit'],
  commencer: [views.start, 'Où commencer'],
  repas: [views.mealForm, 'Repas'],
  symptomes: [views.symptoms, 'Symptômes'],
  historique: [views.history, 'Historique'],
  correlations: [views.correlations, 'Corrélations'],
  reglages: [views.settings, 'Réglages'],
};

const header = document.querySelector('header');
const page = document.querySelector('main');

function render(arriving) {
  const [name, id] = location.hash.replace(/^#\/?/, '').split('/');
  const [view, title] = ROUTES[name] ?? ROUTES[''];
  const isHome = view === views.home;
  closeTooltip();
  if (arriving) {
    document.querySelectorAll('dialog').forEach((d) => d.close());
    document.querySelector('.toast')?.remove();
  }

  // La goose est mise à l'abri si la page qu'on vide la contient
  const goose = document.getElementById('goose');
  if (page.contains(goose)) document.body.append(goose);
  const root = document.createElement('div');
  root.className = `page page-${name || 'accueil'}`;
  page.replaceChildren(root);
  header.classList.toggle('home', isHome);
  header.querySelector('h1').textContent = title;
  document.title = isHome ? 'Poopit' : `${title} – Poopit`;

  const greeting = view(root, id && decodeURIComponent(id));
  if (isHome) hideGoose();
  else placeGoose(root.querySelector('#goose-slot'), () => say(views.chat(), pick(['happy', 'honk', 'normal'])), arriving);
  if (arriving) {
    scrollTo(0, 0);
    if (!isHome && greeting) say(greeting);
  }
}

addEventListener('hashchange', () => render(true));
addEventListener('poopit:refresh', () => render(false));
// Au retour dans l'app, « aujourd'hui » et l'heure proposée peuvent avoir changé
document.addEventListener('visibilitychange', () => {
  const typing = document.activeElement?.matches('input, textarea') || document.querySelector('dialog') || location.hash.startsWith('#/repas/');
  if (!document.hidden && !typing) render(false);
});

render(true);

navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
