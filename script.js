// Typing line (skipped if the library fails to load or motion is reduced)
(function () {
  var el = document.querySelector(".typing");
  var items = ["Web developer.", "Network support.", "Data analyst.", "3D designer."];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.Typed && !reduce) {
    new Typed(".typing", { strings: items, typeSpeed: 60, backSpeed: 35, backDelay: 1600, loop: true });
  } else if (el) {
    el.textContent = items[0];
  }
})();

// Theme
var root = document.documentElement;
var themeBtn = document.getElementById("themeBtn");
function applyTheme(t) {
  root.setAttribute("data-theme", t);
  themeBtn.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
var saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", function () {
  var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
}
menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

// Highlight current section in nav
var links = {};
nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && links[e.target.id]) {
        Object.values(links).forEach(function (l) { l.classList.remove("active"); });
        links[e.target.id].classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
}

// Topcoder skill bars: width relative to the largest category
var bars = document.querySelectorAll("#tcBars li");
var max = 0;
bars.forEach(function (li) { max = Math.max(max, +li.dataset.n); });
function fillBars() { bars.forEach(function (li) { li.querySelector("i").style.setProperty("--w", (li.dataset.n / max) * 100); }); }
var tcBars = document.getElementById("tcBars");
if ("IntersectionObserver" in window) {
  var bo = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { fillBars(); bo.disconnect(); } }, { threshold: .3 });
  bo.observe(tcBars);
} else { fillBars(); }

// Contact form: opens the visitor's email app with the message filled in
var form = document.getElementById("contactForm");
var note = document.getElementById("formNote");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var d = new FormData(form);
  var name = (d.get("name") || "").trim(), email = (d.get("email") || "").trim(), msg = (d.get("message") || "").trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    note.className = "form-note err";
    note.textContent = "Add your name, a valid email address and a message, then try again.";
    return;
  }
  var subject = (d.get("subject") || "").trim() || "Message from " + name;
  var body = msg + "\n\nFrom: " + name + " (" + email + ")";
  window.location.href = "mailto:tawiahgodfred59@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  note.className = "form-note";
  note.textContent = "Your email app should open with the message ready to send.";
  form.reset();
});

document.getElementById("yr").textContent = new Date().getFullYear();