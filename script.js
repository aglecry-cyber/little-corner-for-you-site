const musicFrame = document.querySelector('#music-frame');
const musicSource = document.querySelector('#music-source');
const trackButtons = [...document.querySelectorAll('.track')];

trackButtons.forEach(button => button.addEventListener('click', () => {
  trackButtons.forEach(track => {
    track.classList.toggle('active', track === button);
    track.querySelector('.track-play').textContent = track === button ? '♫' : '▶';
  });
  musicFrame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?rel=0`;
  musicFrame.title = `${button.dataset.artist} — ${button.dataset.title}`;
  musicSource.href = button.dataset.link;
  musicSource.textContent = `открыть трек на YouTube ↗`;
}));

document.querySelector('#letter-form').addEventListener('submit', event => event.preventDefault());
