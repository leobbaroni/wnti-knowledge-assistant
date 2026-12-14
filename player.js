const video = document.querySelector('#screen');
const play = document.querySelector('#play');
const swap = document.querySelector('#switch');
const fallback = document.querySelector('#fallback');
const issue = document.querySelector('#issue');
const captions = document.querySelector('#captions');
const films = {
  trailer: {
    poster: video.getAttribute('poster'),
    title: video.getAttribute('aria-label'),
    label: 'Play trailer',
    duration: '00:22'
  },
  walkthrough: {
    poster: 'media/one-line.webp',
    title: 'WNTI Knowledge Assistant narrated demo, 56 seconds',
    label: 'Play narrated demo',
    duration: '00:56'
  }
};
let current = 'trailer';

function updateButton(button, film) {
  button.querySelector('.label').textContent = film.label;
  button.querySelector('.duration').textContent = film.duration;
  if (film === films.walkthrough) button.setAttribute('aria-describedby', 'voice');
  else button.removeAttribute('aria-describedby');
}

function showFallback() {
  fallback.hidden = false;
  issue.hidden = false;
  video.controls = true;
  play.hidden = true;
}

function selectFilm(name) {
  video.pause();
  video.controls = false;
  video.poster = films[name].poster;
  video.setAttribute('aria-label', films[name].title);
  video.replaceChildren();
  if (name === 'walkthrough') video.append(captions.content.cloneNode(true));
  video.src = document.getElementById(name).href;
  video.load();
  current = name;
  updateButton(play, films[name]);
  updateButton(swap, films[name === 'trailer' ? 'walkthrough' : 'trailer']);
  fallback.hidden = true;
  play.hidden = false;
}

function bringIntoView() {
  const box = video.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) {
    video.scrollIntoView({ block: 'center' });
  }
}

function startFilm() {
  play.hidden = true;
  video.controls = true;
  video.focus({ preventScroll: true });
  bringIntoView();
  video.play().catch(error => {
    // Switching films can cancel a pending play request.
    if (error.name !== 'AbortError') showFallback();
  });
}

function openLink() {
  if (location.hash === '#walkthrough' || location.hash === '#trailer') {
    selectFilm(location.hash.slice(1));
    bringIntoView();
  }
}

if (video.canPlayType('video/mp4') && !video.error) {
  video.controls = false;
  fallback.hidden = true;
  play.hidden = false;
  swap.hidden = false;
  play.addEventListener('click', startFilm);
  swap.addEventListener('click', () => {
    selectFilm(current === 'trailer' ? 'walkthrough' : 'trailer');
    history.replaceState(null, '', '#' + current);
    startFilm();
  });
  video.addEventListener('error', () => {
    if (video.error) showFallback();
  });
  window.addEventListener('hashchange', openLink);
  openLink();
} else {
  showFallback();
}
