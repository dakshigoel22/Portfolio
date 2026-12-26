// A 3D portrait made of dots. It turns toward the pointer and scatters where you touch it.
// makeFace(canvas) draws into a canvas; needs face-data.js. The expression never changes.
window.makeFace = function (cv) {
  var P = window.FACE, ctx = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mx = null, my = null, yaw = 0, pitch = 0, w = 0, h = 0, seen = true;
  var cur = P.map(function () { return still ? null : [Math.random() * 600 - 300, Math.random() * 600 - 300] });
  var cols = P.map(function (p) { return "rgb(" + p[3] + "," + p[4] + "," + p[5] + ")" });
  addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting }).observe(cv);
  function draw(ms) {
    if (!still) requestAnimationFrame(draw);
    if (!seen) return;
    var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (r.width !== w || r.height !== h) { w = r.width; h = r.height; cv.width = w * d; cv.height = h * d }
    if (!w) return;
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    var t = ms * 0.001 || 0, ty = 0, tp = 0;
    if (!still) {
      ty = Math.sin(t * 0.6) * 0.28; 
      if (mx !== null) { ty = Math.max(-0.55, Math.min(0.55, (mx - r.left - w / 2) / 700)); tp = Math.max(-0.2, Math.min(0.2, (my - r.top - h / 2) / 1400)) }
    }
    yaw += (ty - yaw) * 0.06; pitch += (tp - pitch) * 0.06;
    var co = Math.cos(yaw), si = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), k = Math.min(w / 420, h / 480), size = Math.max(1.1, 2.7 * k);
    for (var i = 0; i < P.length; i++) {
      var p = P[i], x = p[0] * co - p[2] * si, z = p[0] * si + p[2] * co, y = p[1] * cp - z * sp; z = p[1] * sp + z * cp;
      var f = 900 / (900 + z), X = w / 2 + x * k * f, Y = h * 0.5 + y * k * f;
      if (!still) {
        var c = cur[i], tx = x * f, tyy = y * f;
        if (mx !== null) { var dx = X - (mx - r.left), dy = Y - (my - r.top), q = Math.hypot(dx, dy); if (q < 34 && q > 0) { tx += dx / q * (34 - q) / k; tyy += dy / q * (34 - q) / k } }
        c[0] += (tx - c[0]) * (0.04 + (i % 17) * 0.004); c[1] += (tyy - c[1]) * (0.04 + (i % 13) * 0.005);
        X = w / 2 + c[0] * k; Y = h * 0.5 + c[1] * k;
      }
      ctx.fillStyle = cols[i]; var s = size * f * (p[6] ? 1.05 : 1.45);
      ctx.fillRect(X - s / 2, Y - s / 2, s, s);
    }
  }
  requestAnimationFrame(draw);
};
