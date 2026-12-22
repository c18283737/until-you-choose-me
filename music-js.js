// AUTOPLAY music.html
window.addEventListener('load', () => {
  try {
    const myMusic = new Audio('./sound/until%20you%20choose%20me%20SOUND.mp3');
    myMusic.volume = 0.4; 
    myMusic.loop = true;

    // Recuperar volumen guardado
    const savedVolume = localStorage.getItem('musicVolume');
    if (savedVolume !== null) {
      myMusic.volume = parseFloat(savedVolume);
    }

    // Escuchar cambios de volumen desde localStorage
    window.addEventListener('storage', (e) => {
      if (e.key === 'musicVolume') {
        myMusic.volume = parseFloat(e.newValue);
      }
    });

    myMusic.play().catch(err => {
      console.log('Error', err);
    });

  } catch (error) {
    console.error('Error', error);
  }
});
