// Colour themes. Pick one with #theme-<name> (optionally -<chapter>) or the selector in index.html.
(function () {
  var chapters = ["see", "know", "act", "check", "rules"];
  var per = { see: "#5fd4e8", know: "#8be39b", act: "#ffc857", check: "#ff9a7e", rules: "#cbaaff" };
  function one(c) { var o = {}; chapters.forEach(function (k) { o[k] = c }); return o }
  var T = {
    teal:   { name: "Deep water (current)", v: ["#042430", "#0e5263", "#02141c", "#eef8f6", "#a9c9c8", "#062430", "#0a6170", "#5fd4e8"], col: per },
    navy:   { name: "Midnight navy + cyan", v: ["#0a1230", "#1b2f6b", "#050a1f", "#eef3ff", "#a9b6dc", "#0a1230", "#14588f", "#4fd8f0"] },
    amber:  { name: "Graphite + amber", v: ["#1b1d21", "#373b43", "#101113", "#f4f2ee", "#b9b6b0", "#17191d", "#7d5200", "#ffb43a"] },
    violet: { name: "Deep violet + mint", v: ["#1c1038", "#402675", "#0e0720", "#f3effc", "#bfb3dc", "#1c1038", "#0b6e51", "#6ff0bd"] },
    black:  { name: "Black, one colour per chapter", v: ["#08090a", "#181a1e", "#000000", "#f2f3f4", "#a6abb0", "#08090a", "#33404d", "#f2f3f4"], col: per }
  };
  var m = location.hash.match(/^#theme-([a-z]+)(?:-([a-z]+))?$/);
  var key = m && T[m[1]] ? m[1] : "teal", t = T[key];
  ["deep", "glow", "dark", "foam", "mute", "ink", "strong", "accent"].forEach(function (n, i) {
    document.documentElement.style.setProperty("--" + n, t.v[i]);
  });
  window.THEMES = T;
  window.THEME = { key: key, chapter: m && m[2], accent: t.v[7], col: t.col || one(t.v[7]) };
  // keep the theme when following links between mock-up pages
  addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href$='.html']");
    if (a && m) a.href = a.getAttribute("href") + "#theme-" + key;
  }, true);
})();
