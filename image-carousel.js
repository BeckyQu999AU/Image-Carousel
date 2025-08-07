const imgs = document.getElementById('imgs');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const image = document.querySelectorAll('#imgs img');

let idx = 0;

let interval = setInterval(run, 2000);

function run() {
  idx++;
  showImg();
}

function showImg() {
  if (idx > image.length - 1) {
    idx = 0;
  } else if (idx < 0) {
    idx = image.length - 1;
  }
  imgs.style.transform = `translateX(${-idx * 500}px)`;
}

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(run, 2000);
}

prevBtn.addEventListener('click', () => {
  idx--;
  showImg();
  resetInterval();
});
nextBtn.addEventListener('click', () => {
  idx++;
  showImg();
  resetInterval();
});
