/* Untuk Bagian Tampilin Judul Ketika diklik - Trailer */
document.querySelectorAll('.thumbnail').forEach(thumbnail => {
  thumbnail.addEventListener('click', function() {
      const videoUrl = this.getAttribute('data-video');
      document.getElementById('main-video').src = videoUrl;

      const videoTitle = this.getAttribute('data-title');
      document.getElementById('video-title').textContent = videoTitle;
  });
});

/* Untuk Bagian Slide Show Pilihan - Genre */
// Carousel scroll function
function scrollCarousel(genre, direction) {
  const grid = document.querySelector(`.movie-grid.${genre}`);
  const scrollAmount = 200; // Adjust this value to set how much to scroll
  grid.scrollBy({
      left: scrollAmount * direction,
      behavior: 'smooth'
  });
}

// Trailer modal functions
function showTrailer(trailerId) {
  const modal = document.getElementById('trailer-modal');
  const iframe = document.getElementById('trailer-iframe');
  iframe.src = `https://www.youtube.com/embed/${trailerId}?autoplay=1`;
  modal.style.display = 'block';
}

function closeTrailer() {
  const modal = document.getElementById('trailer-modal');
  const iframe = document.getElementById('trailer-iframe');
  iframe.src = ''; // Stop the video
  modal.style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
  const modal = document.getElementById('trailer-modal');
  if (event.target == modal) {
      closeTrailer();
  }
}

