document.addEventListener('DOMContentLoaded', () => {
  // Находим model-viewer по тегу, так скрипт сработает с любым ID
  const viewer = document.querySelector('model-viewer');

  if (!viewer) {
    console.error("Ошибка: элемент model-viewer не найден на странице!");
    return;
  }

  let isHoveringModel = false;

  // Отслеживаем движение мыши по экрану
  viewer.addEventListener('pointermove', (event) => {
    const rect = viewer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Проверяем, есть ли под курсором 3D-геометрия
    const hit = viewer.materialFromPoint(x, y);

    if (hit) {
      // Курсор над моделью -> Играем
      if (!isHoveringModel) {
        isHoveringModel = true;
        viewer.play(); 
      }
    } else {
      // Курсор над фоном -> Останавливаем
      if (isHoveringModel) {
        isHoveringModel = false;
        viewer.pause();
        viewer.currentTime = 0; // Возвращает анимацию в начало. Если не нужно — удали эту строку.
      }
    }
  });

  // Защита: если мышка ушла за пределы окна браузера
  viewer.addEventListener('pointerleave', () => {
    if (isHoveringModel) {
      isHoveringModel = false;
      viewer.pause();
      viewer.currentTime = 0;
    }
  });
});