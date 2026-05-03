(function () {
  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createButterfly(layer) {
    var butterfly = document.createElement('div');
    butterfly.className = 'butterfly';
    butterfly.textContent = '🦋';
    butterfly.style.left = randomInRange(0, 100) + 'vw';
    butterfly.style.top = randomInRange(20, 95) + 'vh';
    butterfly.style.animationDuration = randomInRange(8, 14) + 's';
    butterfly.style.animationDelay = randomInRange(0, 5) + 's';
    butterfly.style.fontSize = randomInRange(20, 34) + 'px';
    layer.appendChild(butterfly);
  }

  window.startButterflies = function startButterflies() {
    var layer = document.getElementById('butterfly-layer');
    if (!layer || layer.children.length) return;

    for (var i = 0; i < 14; i++) {
      createButterfly(layer);
    }
  };
})();
