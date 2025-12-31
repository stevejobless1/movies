const catalog = [
  {
    id: '299534',
    title: 'Avatar: Fire and Ash',
    year: 2025,
    genre: 'Sci-Fi',
    type: 'movie',
    tags: ['Epic', '4K', 'Immersive'],
    rating: 'PG-13',
    descriptor: 'A return to Pandora with never-before-seen bioluminescent vistas.',
    videasy: 'https://player.videasy.net/movie/299534?overlay=true&color=3B82F6'
  },
  {
    id: '603692',
    title: 'John Wick: Chapter 4',
    year: 2023,
    genre: 'Action',
    type: 'movie',
    tags: ['Neo-noir', 'Action'],
    rating: 'R',
    descriptor: 'Relentless choreography and neon drenched showdowns.',
    videasy: 'https://player.videasy.net/movie/603692?overlay=true&color=8B5CF6'
  },
  {
    id: '1399',
    title: 'Game of Thrones',
    year: 2011,
    genre: 'Fantasy',
    type: 'tv',
    season: 1,
    episode: 1,
    tags: ['Epic', 'Drama', 'Dragons'],
    rating: 'TV-MA',
    descriptor: 'The saga begins. Winter is always coming.',
    videasy: 'https://player.videasy.net/tv/1399/1/1?episodeSelector=true&overlay=true'
  },
  {
    id: '69069',
    title: 'Dune: Part Two',
    year: 2024,
    genre: 'Adventure',
    type: 'movie',
    tags: ['IMAX', 'Score', 'Epic'],
    rating: 'PG-13',
    descriptor: 'Worms, prophecy, and an uprising across Arrakis.',
    videasy: 'https://player.videasy.net/movie/693134?color=8B5CF6&overlay=true&progress=120'
  },
  {
    id: '21',
    title: 'One Piece',
    year: 1999,
    genre: 'Adventure',
    type: 'anime',
    episode: 1,
    tags: ['Classic', 'Subbed'],
    rating: 'PG',
    descriptor: 'The Straw Hats set sail in the very first voyage.',
    videasy: 'https://player.videasy.net/anime/21/1?episodeSelector=true'
  },
  {
    id: '145139',
    title: 'The First Slam Dunk',
    year: 2023,
    genre: 'Sports',
    type: 'anime',
    tags: ['Feature', 'Subbed'],
    rating: 'PG-13',
    descriptor: 'High-stakes basketball with kinetic animation.',
    videasy: 'https://player.videasy.net/anime/145139?color=5EEAD4&overlay=true'
  },
  {
    id: '66732',
    title: 'Stranger Things',
    year: 2016,
    genre: 'Thriller',
    type: 'tv',
    season: 1,
    episode: 1,
    tags: ['80s', 'Mystery'],
    rating: 'TV-14',
    descriptor: 'Hawkins gets stranger — start from episode one.',
    videasy: 'https://player.videasy.net/tv/66732/1/1?overlay=true&color=8B5CF6'
  },
  {
    id: '653346',
    title: 'Kingdom of the Planet of the Apes',
    year: 2024,
    genre: 'Adventure',
    type: 'movie',
    tags: ['Sci-Fi', 'Sequel'],
    rating: 'PG-13',
    descriptor: 'New leaders rise in a reimagined world.',
    videasy: 'https://player.videasy.net/movie/653346?overlay=true&color=22d3ee'
  },
  {
    id: '615457',
    title: 'Nobody 2',
    year: 2025,
    genre: 'Action',
    type: 'movie',
    tags: ['Action', 'Revenge'],
    rating: 'R',
    descriptor: 'Hutch Mansell is back for another brutal ride.',
    videasy: 'https://player.videasy.net/movie/615457?overlay=true&color=14b8a6'
  },
  {
    id: '100088',
    title: 'Chainsaw Man',
    year: 2022,
    genre: 'Horror',
    type: 'anime',
    episode: 1,
    tags: ['Gritty', 'Fan-favorite'],
    rating: 'TV-MA',
    descriptor: 'Denji cuts through fiends with a chainsaw heart.',
    videasy: 'https://player.videasy.net/anime/100088/1?overlay=true&color=f97316'
  },
  {
    id: '56570',
    title: 'Breaking Bad',
    year: 2008,
    genre: 'Drama',
    type: 'tv',
    season: 1,
    episode: 1,
    tags: ['Iconic', 'Binge'],
    rating: 'TV-MA',
    descriptor: 'Chemistry teacher to kingpin — the pilot that started it.',
    videasy: 'https://player.videasy.net/tv/1396/1/1?overlay=true&color=facc15'
  }
];

const heroTitle = document.querySelector('#hero-title');
const cardGrid = document.querySelector('#card-grid');
const continueGrid = document.querySelector('#continue-grid');
const popularGrid = document.querySelector('#popular-grid');
const overlay = document.querySelector('#player-overlay');
const overlayBackdrop = document.querySelector('#overlay-backdrop');
const videasyFrame = document.querySelector('#videasy-frame');
const overlayTitle = document.querySelector('#overlay-title');
const overlayType = document.querySelector('#overlay-type');
const overlayTags = document.querySelector('#overlay-tags');
const overlayRating = document.querySelector('#overlay-rating');
const messageArea = document.querySelector('#messageArea');
const searchInput = document.querySelector('#search-input');
const filterType = document.querySelector('#filter-type');
const filterGenre = document.querySelector('#filter-genre');
const playHeroBtn = document.querySelector('#play-hero');
const exploreCta = document.querySelector('#explore-cta');
const closeOverlay = document.querySelector('#close-overlay');
const openSearchBtn = document.querySelector('#open-search');
const searchPop = document.querySelector('#search-pop');
const searchPopInput = document.querySelector('#search-pop-input');
const searchResults = document.querySelector('#search-results');
const clearProgress = document.querySelector('#clear-progress');

const STORAGE_KEY = 'cinewave-progress';

const heroItem = catalog.find((item) => item.title === 'The First Slam Dunk') || catalog[0];
heroTitle.textContent = heroItem.title;
playHeroBtn.addEventListener('click', () => openPlayer(heroItem));
exploreCta.addEventListener('click', () => document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' }));

function getProgressMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function setProgressMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

function cardTemplate(item) {
  const progressMap = getProgressMap();
  const progress = progressMap[item.id]?.progress;
  const badge = progress ? `<span class="pill">${progress}% watched</span>` : '';
  return `
    <article class="card" data-id="${item.id}">
      <div class="thumb">${item.title.charAt(0)}</div>
      <div>
        <h4>${item.title}</h4>
        <p class="muted">${item.genre} • ${item.year} • ${item.type.toUpperCase()}</p>
        <p class="muted">${item.descriptor}</p>
      </div>
      <div class="badges">
        <span>${item.rating}</span>
        <span>${item.genre}</span>
        ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>
      ${badge}
    </article>
  `;
}

function renderGrid(list = catalog) {
  cardGrid.innerHTML = list.map(cardTemplate).join('');
}

function renderPopular() {
  const movies = catalog.filter((item) => item.type === 'movie');
  popularGrid.innerHTML = movies.map(cardTemplate).join('');
}

function renderContinue() {
  const progressMap = getProgressMap();
  const continued = catalog.filter((item) => progressMap[item.id]);
  const html = continued.length
    ? continued.map(cardTemplate).join('')
    : '<p class="muted">You have not started anything yet.</p>';
  continueGrid.innerHTML = html;
}

function applyFilters() {
  const term = searchInput.value.toLowerCase();
  const type = filterType.value;
  const genre = filterGenre.value;

  const filtered = catalog.filter((item) => {
    const matchesType = type === 'all' || item.type === type;
    const matchesGenre = genre === 'all' || item.genre === genre;
    const matchesTerm =
      !term ||
      item.title.toLowerCase().includes(term) ||
      item.tags.some((tag) => tag.toLowerCase().includes(term)) ||
      item.descriptor.toLowerCase().includes(term);
    return matchesType && matchesGenre && matchesTerm;
  });

  renderGrid(filtered);
}

function openPlayer(item) {
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  overlayTitle.textContent = item.title;
  overlayType.textContent = item.type === 'tv' ? 'TV Show' : item.type === 'anime' ? 'Anime' : 'Movie';
  overlayRating.textContent = item.rating;
  overlayTags.textContent = `${item.genre} • ${item.year} • ${item.tags.join(', ')}`;
  videasyFrame.src = item.videasy;
}

function closePlayer() {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  videasyFrame.src = '';
}

function wireCards(container) {
  container.addEventListener('click', (evt) => {
    const card = evt.target.closest('.card');
    if (!card) return;
    const item = catalog.find((c) => c.id === card.dataset.id);
    if (item) openPlayer(item);
  });
}

function openSearch() {
  searchPop.classList.add('active');
  searchPopInput.focus();
}

function closeSearch() {
  searchPop.classList.remove('active');
  searchPopInput.value = '';
  searchResults.innerHTML = '';
}

function renderSearchResults(term) {
  const filtered = catalog.filter((item) => item.title.toLowerCase().includes(term.toLowerCase()));
  searchResults.innerHTML = filtered.length ? filtered.map(cardTemplate).join('') : '<p class="muted">No matches found.</p>';
}

function seedHero() {
  const badge = document.querySelector('.glass-card .progress-label');
  const map = getProgressMap();
  if (map[heroItem.id]) {
    badge.textContent = `Continue • ${map[heroItem.id].progress}%`;
  }
}

window.addEventListener('message', (event) => {
  if (typeof event.data !== 'string') return;
  try {
    const payload = JSON.parse(event.data);
    const progressMap = getProgressMap();
    progressMap[payload.id] = { progress: Math.round(payload.progress || 0), updatedAt: Date.now() };
    setProgressMap(progressMap);
    messageArea.textContent = `Updated ${payload.type} ${payload.id}: ${progressMap[payload.id].progress}% at ${payload.timestamp}s`;
    renderContinue();
    seedHero();
  } catch (e) {
    messageArea.textContent = event.data;
  }
});

function init() {
  renderGrid();
  renderPopular();
  renderContinue();
  seedHero();

  wireCards(cardGrid);
  wireCards(popularGrid);
  wireCards(continueGrid);
  wireCards(searchResults);

  searchInput.addEventListener('input', applyFilters);
  filterType.addEventListener('change', applyFilters);
  filterGenre.addEventListener('change', applyFilters);

  exploreCta.addEventListener('click', () => cardGrid.scrollIntoView({ behavior: 'smooth' }));

  overlayBackdrop.addEventListener('click', closePlayer);
  closeOverlay.addEventListener('click', closePlayer);

  openSearchBtn.addEventListener('click', openSearch);
  searchPop.addEventListener('click', (evt) => {
    if (evt.target === searchPop) closeSearch();
  });
  searchPopInput.addEventListener('input', (evt) => renderSearchResults(evt.target.value));

  clearProgress.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    renderContinue();
    seedHero();
  });
}

init();
