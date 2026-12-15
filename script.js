// ===== 1. Project data: add a new project by adding an object here =====
const projects = [
  { title: "Tally → Google Sheets Sync", icon: "📊", cat: "automation",
    desc: "Python script that pulls accounting data from Tally and syncs it to Google Sheets every day.",
    tags: ["Python", "Tally", "Sheets API"] },
  { title: "CA Firm Automation", icon: "🧾", cat: "automation",
    desc: "Automation tools and services for chartered accountant firms in India.",
    tags: ["Python", "Business"] },
  { title: "Face Recognition Attendance", icon: "🙂", cat: "ai",
    desc: "Attendance app that marks people present by recognising their face.",
    tags: ["Python", "Kivy", "OpenCV"], link: "https://github.com/prasadmano/Face-Recognition" },
  { title: "Hand-Gesture Mouse", icon: "🖐️", cat: "ai",
    desc: "Control the mouse pointer with hand gestures through a webcam.",
    tags: ["Python", "Computer Vision"], link: "https://github.com/prasadmano/Mouse_pointer" },
  { title: "Flipkart Web Scraper", icon: "🕷️", cat: "automation",
    desc: "Scrapes product data from Flipkart for analysis.",
    tags: ["Python", "Scraping"], link: "https://github.com/prasadmano/flipkart_webscraping" },
  { title: "Tamil AI Shorts Channels", icon: "🎬", cat: "content",
    desc: "Automated pipeline for Tamil AI comedy and drama YouTube Shorts.",
    tags: ["AI", "Automation", "YouTube"] },
  { title: "Tamil Kids YouTube Channel", icon: "🧸", cat: "content",
    desc: "A Tamil-language channel for kids, with automated production.",
    tags: ["Content", "Automation"] },
];

// ===== 2. Render project cards into the grid =====
const grid = document.getElementById("projectGrid");
function render(filter = "all") {
  grid.innerHTML = projects
    .filter(p => filter === "all" || p.cat === filter)
    .map(p => `
      <article class="card">
        <div class="icon">${p.icon}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">View code ↗</a>` : ""}
      </article>`).join("");
}
render();

// ===== 3. Filter buttons =====
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

// ===== 4. Typing effect in the hero =====
const words = ["automation tools.", "data pipelines.", "AI content.", "things in the cloud."];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else { deleting = !deleting; if (!deleting) w = (w + 1) % words.length; }
  setTimeout(type, deleting ? 50 : (c === word.length ? 1400 : 90));
}
type();

// ===== 5. Light / dark theme (remembered in the browser) =====
const root = document.documentElement, toggle = document.getElementById("themeToggle");
function setTheme(t) { root.dataset.theme = t; toggle.textContent = t === "dark" ? "☀️" : "🌙"; }
try { setTheme(localStorage.getItem("theme") || "dark"); } catch (e) { setTheme("dark"); }
toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ===== 6. Reveal sections as you scroll =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add("visible"));
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== 7. Footer: year + which cloud is serving this page =====
document.getElementById("year").textContent = new Date().getFullYear();
const h = location.hostname;
document.getElementById("host").textContent =
  h.endsWith("github.io") ? "GitHub Pages" :
  h.endsWith("netlify.app") ? "Netlify" :
  h.endsWith("vercel.app") ? "Vercel" :
  h.includes("web.app") || h.includes("firebaseapp") ? "Firebase" :
  h.includes("cloudfront") || h.includes("amazonaws") ? "AWS" : "the cloud";

// ===== 8. Contact form only works where a server can receive it =====
// GitHub Pages only serves static files, so it can't accept form submissions.
// Netlify reads the form when it deploys and stores submissions for us.
const form = document.getElementById("contactForm");
if (h.endsWith("github.io")) {
  document.getElementById("formNote").innerHTML =
    'This GitHub Pages copy can\'t receive messages. Use the <a href="https://prasadmano.netlify.app/#contact">Netlify version</a>.';
  form.querySelector("button").disabled = true;
}
