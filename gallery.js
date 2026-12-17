(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".gallery-grid button"));
  var dialog = document.getElementById("lightbox");
  if (!dialog || !buttons.length) return;

  var stage = dialog.querySelector("[data-stage]");
  var img = dialog.querySelector("[data-photo]");
  var caption = dialog.querySelector("[data-caption]");
  var count = dialog.querySelector("[data-count]");
  var index = 0;
  var lastFocus = null;
  var startX = 0;
  var startY = 0;

  function show(next) {
    index = (next + buttons.length) % buttons.length;
    var button = buttons[index];
    var alt = button.getAttribute("data-alt") || "";
    img.src = button.getAttribute("data-full");
    img.alt = alt;
    caption.textContent = alt;
    count.textContent = index + 1 + " / " + buttons.length;
  }

  function openAt(i) {
    lastFocus = document.activeElement;
    show(i);
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
  }

  buttons.forEach(function (button, i) {
    button.addEventListener("click", function () {
      openAt(i);
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", function () {
    dialog.close();
  });
  dialog.querySelector("[data-prev]").addEventListener("click", function () {
    show(index - 1);
  });
  dialog.querySelector("[data-next]").addEventListener("click", function () {
    show(index + 1);
  });

  dialog.addEventListener("close", function () {
    img.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });

  stage.addEventListener("click", function (event) {
    if (event.target === stage) dialog.close();
  });

  stage.addEventListener(
    "touchstart",
    function (event) {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    function (event) {
      var dx = event.changedTouches[0].clientX - startX;
      var dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      show(dx < 0 ? index + 1 : index - 1);
    },
    { passive: true }
  );
})();
