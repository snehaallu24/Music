document.addEventListener('DOMContentLoaded', function () {
  const songContainers = document.querySelectorAll('.movie');

  songContainers.forEach(function (container) {
    container.addEventListener('click', function () {
        const audio = this.querySelector('audio');

        // Pause all other audio elements except the one clicked
        songContainers.forEach(function (otherContainer) {
          const otherAudio = otherContainer.querySelector('audio');
          if (otherAudio !== audio && !otherAudio.paused) {
            otherAudio.pause();
            otherAudio.classList.add('d-none'); // Hide other audio elements
          }
        });

        audio.classList.toggle('d-none');

        if (audio.paused) {
          audio.play();
        } else {
          audio.pause();
        }
      });
    });
  });