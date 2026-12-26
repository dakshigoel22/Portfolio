// Header and chat for the mock-ups. Chat answers are scripted from public facts.
(function () {
  var QA = [
    ["What does Dakshi focus on?", "Making AI systems people can rely on: whether they see, know, act, check and follow the rules. The thread is knowing when to act, and when not to.", "about.html", "Read the story"],
    ["What did RL change in Zero-Bluff RAG?", "Balanced accuracy rose from 42.8% with no RL to 58.9% with the R2 reward and DAPO, and abstention reached 97.3% on HotpotQA.", "case-study.html", "Open the case study"],
    ["Where has Dakshi worked?", "The Real Brokerage, Mozrest, Infineon and LTIMindtree, and as a teaching assistant at the University of Maryland.", "resume.html", "See the resume"]
  ];
  window.makeChat = function (el) {
    el.classList.add("chat");
    el.innerHTML = '<div class="who"><span class="bot"></span>Ask Dakshi AI</div><div class="log" aria-live="polite"><div class="msg">Ask me about Dakshi’s projects, experience or research.</div></div><div class="chips"></div><form><input aria-label="Your question" placeholder="Type a question"><button>Send</button></form><small>Mock-up: only the suggested questions have answers.</small>';
    var log = el.querySelector(".log");
    function say(text, me, href, label) {
      var d = document.createElement("div"); d.className = "msg" + (me ? " me" : ""); d.textContent = text;
      if (href) { var a = document.createElement("a"); a.href = href; a.textContent = label; d.appendChild(document.createElement("br")); d.appendChild(a) }
      log.appendChild(d); log.scrollTop = log.scrollHeight;
    }
    QA.forEach(function (q) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = q[0];
      b.onclick = function () { say(q[0], true); say(q[1], false, q[2], q[3]) };
      el.querySelector(".chips").appendChild(b);
    });
    el.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); var i = el.querySelector("input"); if (!i.value.trim()) return;
      say(i.value, true); say("The real chatbot will answer this. In the mock-up, try a suggested question."); i.value = "";
    };
  };
  var I = window.ICONS || {};
  // swap <i data-i="Name"></i> for the icon
  window.icons = function (root) { [].forEach.call((root || document).querySelectorAll("i[data-i]"), function (e) { e.outerHTML = I[e.dataset.i] || "" }) };
  var top = document.querySelector("nav.top");
  if (top) {
    var here = document.body.dataset.page;
    top.innerHTML = "<b>DG</b>" + [["a2-deep-water.html", "Home", "Home"], ["about.html", "About", "User"], ["resume.html", "Resume", "FileText"], ["case-study.html", "Case study", "Layers"]]
      .map(function (l) { return '<a href="' + l[0] + '"' + (l[1] === here ? " aria-current=page" : "") + ' aria-label="' + l[1] + '">' + (I[l[2]] || "") + "<span>" + l[1] + "</span></a>" }).join("");
    var foot = document.createElement("footer");
    foot.innerHTML = [["https://github.com/dakshigoel22", "Github", "GitHub"], ["https://www.linkedin.com/in/dakshi-iit/", "Linkedin", "LinkedIn"], ["mailto:dakshi22@umd.edu", "Mail", "dakshi22@umd.edu"]]
      .map(function (l) { return '<a class="chip" target="_blank" rel="noreferrer" href="' + l[0] + '">' + (I[l[1]] || "") + l[2] + "</a>" }).join("");
    document.body.appendChild(foot);
  }
  icons();
  // marquees repeat their content once so the loop has no gap
  [].forEach.call(document.querySelectorAll(".marquee>div"), function (m) { m.innerHTML += m.innerHTML });
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in");
      [].forEach.call(e.target.querySelectorAll("[data-n]"), function (n) {
        var end = +n.dataset.n, dp = (n.dataset.n.split(".")[1] || "").length, t0 = null;
        if (still) return;
        requestAnimationFrame(function step(t) { t0 = t0 || t; var q = Math.min(1, (t - t0) / 1300); n.textContent = (end * (1 - Math.pow(1 - q, 3))).toFixed(dp); if (q < 1) requestAnimationFrame(step) });
      });
    });
  }, { threshold: 0.15 });
  [].forEach.call(document.querySelectorAll(".reveal"), function (e, i) { e.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(e) });
  // cards tilt toward the pointer and glow under it
  addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".card"); if (!c || still) return;
    var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty("--x", x + "px"); c.style.setProperty("--y", y + "px");
    c.style.transform = "perspective(800px) rotateX(" + (0.5 - y / r.height) * 4 + "deg) rotateY(" + (x / r.width - 0.5) * 4 + "deg)";
    c.onpointerleave = function () { c.style.transform = "" };
  });
  var bar = document.querySelector(".bar-top");
  if (bar) addEventListener("scroll", function () { bar.style.transform = "scaleX(" + scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + ")" }, { passive: true });
  [].forEach.call(document.querySelectorAll("canvas.face"), window.makeFace || function () {});
  if (window.self !== window.top && window.parent.location.pathname.indexOf("themes") > -1) return;
  var fab = document.createElement("button"); fab.className = "btn fab"; var chatIcon = (window.ICONS || {}).MessageCircle || ""; fab.innerHTML = chatIcon + "<span>Ask Dakshi AI</span>"; fab.setAttribute("aria-label", "Ask Dakshi AI"); fab.setAttribute("aria-expanded", "false");
  var panel = document.createElement("div"); panel.className = "panel"; panel.hidden = true;
  var box = document.createElement("div"); panel.appendChild(box);
  fab.onclick = function () { panel.hidden = !panel.hidden; fab.setAttribute("aria-expanded", String(!panel.hidden)) };
  document.body.appendChild(panel); document.body.appendChild(fab); window.makeChat(box);
  [].forEach.call(document.querySelectorAll(".bot"), function (b) { b.innerHTML = (window.ICONS || {}).MessageCircle || "" });
})();
