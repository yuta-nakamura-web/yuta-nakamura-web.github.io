const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

document.querySelectorAll('.works figure').forEach(function (fig) {
  fig.addEventListener('click', function () {
    const img = fig.querySelector('img');
    modalImg.src = img.src;
    modalTitle.textContent = fig.querySelector('figcaption').textContent;
    modalDesc.textContent = fig.dataset.desc;
    modal.classList.add('open');
  });
});

document.getElementById('modal-close').addEventListener('click', function () {
  modal.classList.remove('open');
});

modal.addEventListener('click', function (e) {
  if (e.target === modal) {
    modal.classList.remove('open');
  }
});