
const myMusic = new Audio('./sound/until%20you%20choose%20me%20SOUND.mp3');

myMusic.volume = 0.4;
myMusic.loop = true;

const savedVolume = localStorage.getItem('musicVolume');
if (savedVolume !== null) {
  myMusic.volume = parseFloat(savedVolume);
}

window.addEventListener('storage', (e) => {
  if (e.key === 'musicVolume' && e.newValue !== null) {
    myMusic.volume = parseFloat(e.newValue);
  }
});

document.getElementById('play-button').addEventListener('click', () => {
  myMusic.play().catch(err => {
    console.error('Error playing music:', err);
  });
});
