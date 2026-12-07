/* ============================================================
   西湖 · 人间天堂  H5 交互逻辑
   舞台 640×1040 等比缩放 ｜ 箭头 / 圆点 / 键盘 切换（循环）
   作者：张宇煌
   ============================================================ */
(function () {
  "use strict";

  var STAGE_W = 640;
  var STAGE_H = 1040;

  var stage = document.getElementById("stage");
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var dotsBox = document.getElementById("dots");
  var indicator = document.getElementById("indicator");
  var btnPrev = document.getElementById("btnPrev");
  var btnNext = document.getElementById("btnNext");
  var btnStart = document.getElementById("btnStart");
  var current = 0;
  var total = pages.length;
  pages.forEach(function (p, i) {
    if (p.classList.contains("active")) { current = i; }
  });

  /* ---------- 舞台等比缩放适配 ---------- */
  function fit() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var scale = Math.min(vw / STAGE_W, vh / STAGE_H);
    stage.style.transform = "scale(" + scale + ")";
  }
  window.addEventListener("resize", fit);
  window.addEventListener("orientationchange", fit);
  fit();

  /* ---------- 底部圆点导航 ---------- */
  var dots = pages.map(function (page, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "dot";
    b.setAttribute("aria-label", "第 " + (i + 1) + " 页 · " + page.dataset.title);
    b.title = page.dataset.title;
    b.addEventListener("click", function () { goTo(i); });
    dotsBox.appendChild(b);
    return b;
  });

  /* ---------- 页面切换（循环） ---------- */
  function goTo(i) {
    var next = ((i % total) + total) % total;
    if (next === current && pages[next].classList.contains("active")) {
      render();
      return;
    }
    pages[current].classList.remove("active");
    current = next;
    pages[current].classList.add("active");
    render();
  }

  function render() {
    dots.forEach(function (d, i) {
      d.classList.toggle("on", i === current);
      d.setAttribute("aria-current", i === current ? "true" : "false");
    });
    indicator.textContent = (current + 1) + " / " + total + " · " + pages[current].dataset.title;
  }

  btnPrev.addEventListener("click", function () { goTo(current - 1); });
  btnNext.addEventListener("click", function () { goTo(current + 1); });
  btnStart.addEventListener("click", function () { goTo(1); });

  /* ---------- 键盘左右方向键 ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { goTo(current - 1); }
    else if (e.key === "ArrowRight") { goTo(current + 1); }
  });

  render();
})();
