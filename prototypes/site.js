// Header and chat for the mock-ups. Chat answers are scripted from public facts.
(function () {
  var QA = [
    ["What does Dakshi focus on?", "Making AI systems people can rely on: whether they see, know, act, check and follow the rules. The thread is knowing when to act, and when not to.", "about.html", "Read the story"],
    ["What did RL change in Zero-Bluff RAG?", "Balanced accuracy rose from 42.8% with no RL to 58.9% with the R2 reward and DAPO, and abstention reached 97.3% on HotpotQA.", "case-study.html", "Open the case study"],
    ["Where has Dakshi worked?", "The Real Brokerage, Mozrest, Infineon and LTIMindtree, and as a teaching assistant at the University of Maryland.", "resume.html", "See the resume"]
  ];
  window.makeChat = function (el) {
    el.classList.add("chat");
    el.innerHTML = '<b>Ask Dakshi AI</b><div class="log" aria-live="polite"><div class="msg">Ask me about Dakshi’s projects, experience or research.</div></div><div class="chips"></div><form><input aria-label="Your question" placeholder="Type a question"><button>Send</button></form><small>Mock-up: only the suggested questions have answers.</small>';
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
  var top = document.querySelector("nav.top");
  if (top) {
    var here = document.body.dataset.page;
    top.innerHTML = "<b>Dakshi Goel</b>" + [["a2-deep-water.html", "Home"], ["about.html", "About"], ["resume.html", "Resume"], ["case-study.html", "Case study"]]
      .map(function (l) { return '<a href="' + l[0] + '"' + (l[1] === here ? " aria-current=page" : "") + ">" + l[1] + "</a>" }).join("");
  }
  if (window.self !== window.top && window.parent.location.pathname.indexOf("themes") > -1) return;
  var fab = document.createElement("button"); fab.className = "btn fab"; fab.textContent = "Ask Dakshi AI"; fab.setAttribute("aria-expanded", "false");
  var panel = document.createElement("div"); panel.className = "panel"; panel.hidden = true;
  var box = document.createElement("div"); panel.appendChild(box);
  fab.onclick = function () { panel.hidden = !panel.hidden; fab.setAttribute("aria-expanded", String(!panel.hidden)) };
  document.body.appendChild(panel); document.body.appendChild(fab); window.makeChat(box);
})();
