// Draws the 161 chunk squares and replays the ingestion pipeline.
// Without JavaScript the page still shows the steps and the total.
(function () {
  var TOTAL = 161;
  var grid = document.getElementById('chunks');
  var count = document.getElementById('count');
  var button = document.getElementById('run');
  var nodes = document.querySelectorAll('.nodes li');

  for (var i = 0; i < TOTAL; i++) grid.appendChild(document.createElement('i'));
  var cells = grid.children;

  function show(n) {
    for (var i = 0; i < TOTAL; i++) cells[i].classList.toggle('empty', i >= n);
    count.textContent = n;
  }

  function finish() {
    show(TOTAL);
    nodes.forEach(function (node) { node.classList.add('on'); });
    button.disabled = false;
  }

  function run() {
    button.disabled = true;
    show(0);
    nodes.forEach(function (node, i) {
      node.classList.remove('on');
      setTimeout(function () { node.classList.add('on'); }, 300 + i * 450);
    });
    setTimeout(function () {
      var n = 0;
      var timer = setInterval(function () {
        n = Math.min(n + 4, TOTAL);
        show(n);
        if (n === TOTAL) { clearInterval(timer); finish(); }
      }, 30);
    }, 300 + nodes.length * 450);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
  } else {
    button.hidden = false;
    button.addEventListener('click', run);
    run();
  }
})();
