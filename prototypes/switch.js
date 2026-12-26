// Mock-up switcher, not part of any design.
(function () {
  var here = location.pathname.split("/").pop();
  var bar = document.createElement("nav");
  bar.setAttribute("aria-label", "Design directions");
  bar.style.cssText = "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:99;display:flex;gap:2px;padding:4px;border-radius:999px;background:#fff;box-shadow:0 4px 20px #0006;font:600 13px system-ui;white-space:nowrap";
  [["a2-deep-water.html", "A2"], ["a-deep-water.html", "A Deep water"], ["b-threshold.html", "B Threshold"], ["c-five-stages.html", "C Stages"]].forEach(function (d) {
    var a = document.createElement("a");
    a.href = d[0]; a.textContent = d[1];
    a.style.cssText = "padding:8px 12px;border-radius:999px;text-decoration:none;" + (d[0] === here ? "background:#111;color:#fff" : "color:#111");
    bar.appendChild(a);
  });
  document.body.appendChild(bar);
})();
