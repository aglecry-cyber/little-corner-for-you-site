const audio = document.querySelector('#audio-player');
const trackButtons = [...document.querySelectorAll('.track')];
const label = document.querySelector('#now-playing-label');
const playToggle = document.querySelector('#play-toggle');
const record = document.querySelector('.record');
let activeIndex = -1;
const formatTime = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : '0:00';
function paintPlaying(playing) {
  playToggle.textContent = playing ? 'Ⅱ' : '▶';
  playToggle.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  record.classList.toggle('playing', playing);
  trackButtons.forEach((button, index) => button.querySelector('.track-play').textContent = index === activeIndex && playing ? '♫' : '▶');
}
function chooseTrack(index, autoplay = true) {
  activeIndex = (index + trackButtons.length) % trackButtons.length;
  const button = trackButtons[activeIndex];
  trackButtons.forEach((item, i) => item.classList.toggle('active', i === activeIndex));
  label.textContent = `${button.dataset.artist} — ${button.dataset.title}`;
  audio.src = button.dataset.src;
  audio.load();
  if (autoplay) audio.play().catch(() => { label.textContent = 'не удалось запустить — нажми ещё раз'; });
}
trackButtons.forEach((button, index) => button.addEventListener('click', () => {
  if (activeIndex === index && !audio.paused) audio.pause();
  else chooseTrack(index);
}));
playToggle.addEventListener('click', () => {
  if (activeIndex < 0) chooseTrack(0);
  else if (audio.paused) audio.play();
  else audio.pause();
});
document.querySelector('#previous').addEventListener('click', () => chooseTrack(activeIndex <= 0 ? 0 : activeIndex - 1));
document.querySelector('#next').addEventListener('click', () => chooseTrack(activeIndex < 0 ? 0 : activeIndex + 1));
document.querySelector('#volume').addEventListener('input', event => { audio.volume = Number(event.target.value); });
document.querySelector('#seek').addEventListener('input', event => { if (Number.isFinite(audio.duration)) audio.currentTime = Number(event.target.value) / 1000 * audio.duration; });
audio.addEventListener('play', () => paintPlaying(true));
audio.addEventListener('pause', () => paintPlaying(false));
audio.addEventListener('ended', () => chooseTrack(activeIndex + 1));
audio.addEventListener('timeupdate', () => {
  document.querySelector('#current-time').textContent = formatTime(audio.currentTime);
  document.querySelector('#duration').textContent = formatTime(audio.duration);
  if (Number.isFinite(audio.duration)) document.querySelector('#seek').value = String(Math.round(audio.currentTime / audio.duration * 1000));
});
document.querySelector('#letter-form').addEventListener('submit', event => event.preventDefault());
