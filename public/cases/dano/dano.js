/* Dano case study: zoom the 1920px canvas to the window, make the section chips clickable,
   pause the looping videos while they are off screen. */
(function () {
  var stage = document.getElementById("stage");
  var W = 1920;

  function fit() {
    var z = Math.min(1, document.documentElement.clientWidth / W);
    stage.style.setProperty("--z", z);
  }
  fit();
  addEventListener("resize", fit);

  // chips: the dark chip of each nav row names the section that row opens
  var navs = Array.prototype.slice.call(stage.querySelectorAll('[data-name^="Section nav"]'));
  var target = {};
  navs.forEach(function (nav) {
    var on = nav.querySelector('[class*="bg-[#1e1b1c]"]');
    if (on) target[on.textContent.trim()] = nav;
  });
  // "리서치" has no nav row of its own: it starts with the TOPIK numbers
  if (!target["리서치"]) target["리서치"] = stage.querySelector('[data-name="Stat · TOPIK"]');

  navs.forEach(function (nav) {
    Array.prototype.forEach.call(nav.children, function (chip) {
      var label = chip.textContent.trim();
      var to = target[label];
      if (!to) return;
      chip.classList.add("dano-chip");
      chip.setAttribute("role", "link");
      chip.setAttribute("tabindex", "0");
      chip.setAttribute("aria-label", label + " 섹션으로 이동");
      var go = function () {
        var z = parseFloat(getComputedStyle(stage).getPropertyValue("--z")) || 1;
        var y = to.getBoundingClientRect().top + scrollY - 24 * z;
        scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      };
      chip.addEventListener("click", go);
      chip.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  });

  // videos play only while visible (and never with reduced motion)
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vids = stage.querySelectorAll("video");
  if (still) {
    Array.prototype.forEach.call(vids, function (v) {
      v.removeAttribute("autoplay");
      v.pause();
    });
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) e.target.play().catch(function () {});
        else e.target.pause();
      });
    });
    Array.prototype.forEach.call(vids, function (v) {
      io.observe(v);
    });
  }
})();
