const modelViewer = document.querySelector('model-viewer');

// 1. Логика полосы загрузки (осталась без изменений)
const onProgress = (event) => {
  const progressBar = event.target.querySelector('.progress-bar');
  const updatingBar = event.target.querySelector('.update-bar');
  updatingBar.style.width = `${event.detail.totalProgress * 100}%`;
  if (event.detail.totalProgress === 1) {
    progressBar.classList.add('hide');
    event.target.removeEventListener('progress', onProgress);
  } else {
    progressBar.classList.remove('hide');
  }
};
modelViewer.addEventListener('progress', onProgress);


// 2. Логика для кнопки "Авто 360"
const autoRotateBtn = document.getElementById('auto-rotate-btn');

autoRotateBtn.addEventListener('click', () => {
  // Проверяем, включено ли вращение прямо сейчас
  if (modelViewer.hasAttribute('auto-rotate')) {
    modelViewer.removeAttribute('auto-rotate');
    autoRotateBtn.classList.remove('active');
  } else {
    modelViewer.setAttribute('auto-rotate', '');
    autoRotateBtn.classList.add('active');
  }
});


// 3. Логика для кнопки "Анимация"
const animationBtn = document.getElementById('animation-btn');

animationBtn.addEventListener('click', () => {
  // Проверяем, проигрывается ли встроенная анимация модели в данный момент
  if (modelViewer.paused) {
    modelViewer.play();
    animationBtn.classList.add('active');
  } else {
    modelViewer.pause();
    animationBtn.classList.remove('active');
  }
});

// Синхронизируем начальное состояние кнопки "Анимация" при полной загрузке модели
modelViewer.addEventListener('load', () => {
  if (!modelViewer.paused) {
    animationBtn.classList.add('active');
  }
});