document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('imgUpload');
  const preview = document.getElementById('imagePreview');

  if (!input || !preview) return;

  const savedPhoto = localStorage.getItem('ajma_admin_photo');

  function showPhoto(src) {
    preview.innerHTML = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Gallery image';
    preview.appendChild(img);
  }

  if (savedPhoto) showPhoto(savedPhoto);

  input.addEventListener('change', function

