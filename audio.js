document.addEventListener('DOMContentLoaded', function () {
  const movieContainers = document.querySelectorAll('.movie');

  movieContainers.forEach(function (container) {
    container.addEventListener('click', function () {
      const audio = this.querySelector('audio');

      // Pause all other audio elements except the one clicked
      movieContainers.forEach(function (otherContainer) {
        const otherAudio = otherContainer.querySelector('audio');
        if (otherAudio !== audio && !otherAudio.paused) {
          otherAudio.pause();
          otherAudio.classList.add('d-none'); // Hide other audio elements
        }
      });

      // If audio is paused or not already playing, play it
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }

      // Toggle the display of the audio element
      audio.classList.toggle('d-none');
    });
  });
});
