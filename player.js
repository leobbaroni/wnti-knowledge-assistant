const film = document.querySelector('#film');
const video = document.querySelector('#trailer');
const play = document.querySelector('#play');
const rail = document.querySelector('.chapters');
const chapters = [...rail.querySelectorAll('.chapter')];
const issue = document.querySelector('#issue');
const description = document.querySelector('#description');
let pendingTime;
let stillTime;

function showIssue() {
  issue.hidden = false;
  video.controls = true;
  play.hidden = true;
}

function highlight() {
  const active = chapters.filter(button => video.currentTime >= Number(button.dataset.start)).pop();
  for (const button of chapters) {
    if (button === active && !video.ended) button.setAttribute('aria-current', 'time');
    else button.removeAttribute('aria-current');
  }
}

function cue(chapter, startPlayback) {
  window.removeEventListener('load', cueInitialFrame);
  if (startPlayback) stillTime = undefined;
  const fromPoster = document.activeElement === play;
  play.hidden = startPlayback;
  video.controls = startPlayback;
  issue.hidden = true;
  if (fromPoster && startPlayback) video.focus({ preventScroll: true });

  if (chapter) {
    if (!startPlayback) {
      // Keep native controls off the cited passage until the visitor starts playback.
      video.pause();
      play.classList.add('still');
      play.setAttribute('aria-label', 'Play from this frame');
      play.focus({ preventScroll: true });
    }
    const time = Number(startPlayback ? chapter.dataset.start : chapter.dataset.still);
    if (!startPlayback) stillTime = time;
    if (video.readyState === HTMLMediaElement.HAVE_NOTHING) {
      pendingTime = time;
      video.preload = 'auto';
      video.load();
    } else {
      video.currentTime = time;
    }
    const rect = video.getBoundingClientRect();
    if (!startPlayback || rect.top < 0 || rect.bottom > innerHeight) {
      film.scrollIntoView({ block: 'start' });
    }
  }
  if (startPlayback) {
    video.play().catch(error => {
      // Native controls stay available if the browser requires a second tap.
      if (!['NotAllowedError', 'AbortError'].includes(error.name)) showIssue();
    });
  }
}

function openFragment() {
  if (location.hash === '#description') {
    description.open = true;
    description.scrollIntoView();
    return;
  }
  const target = chapters.find(button => '#' + button.id === location.hash);
  if (target && !rail.hidden) cue(target, false);
}

if (video.canPlayType('video/mp4') && !video.error) {
  video.controls = false;
  play.hidden = false;
  rail.hidden = false;
  play.addEventListener('click', () => cue(null, true));
  for (const chapter of chapters) {
    chapter.addEventListener('click', () => {
      history.replaceState(null, '', '#' + chapter.id);
      cue(chapter, true);
    });
  }
  video.addEventListener('timeupdate', highlight);
  video.addEventListener('seeking', highlight);
  video.addEventListener('seeked', () => {
    // Some mobile players reset to frame zero when the decoder opens. Retry once.
    const time = stillTime;
    stillTime = undefined;
    if (time !== undefined && video.paused && Math.abs(video.currentTime - time) > 0.1) {
      video.currentTime = time;
    }
  });
  video.addEventListener('loadedmetadata', () => {
    if (pendingTime !== undefined) {
      video.currentTime = pendingTime;
      pendingTime = undefined;
    }
  });
  video.addEventListener('error', showIssue);
} else {
  showIssue();
}

window.addEventListener('hashchange', openFragment);
// Finish the browser's initial fragment jump and video layout before seeking.
function cueInitialFrame() {
  if (location.hash) requestAnimationFrame(() => requestAnimationFrame(openFragment));
}
window.addEventListener('load', cueInitialFrame, { once: true });
