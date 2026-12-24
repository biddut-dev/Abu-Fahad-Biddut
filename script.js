// Optional: paste your YouTube embed URL (e.g. "https://www.youtube.com/embed/VIDEO_ID")
// after uploading Abu_Fahad_Biddut_Portfolio_Video_FINAL.mp4!
const PORTFOLIO_VIDEO_URL = "";

const EMAIL = "biddut242-15-511@diu.edu.bd";

// Theme toggle (persisted)
const html = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  html.setAttribute("data-theme", savedTheme);
}
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Active navigation highlight
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "";
  sections.forEach((sec) => {
    if (y >= sec.offsetTop) current = sec.id;
  });
  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

// Project filter tabs
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = (card.dataset.cat || "").split(" ");
      card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

// Lightbox modal
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-cap");
function closeLightbox() { lightbox.classList.remove("open"); lbImg.src = ""; }
document.querySelectorAll(".lightbox-trigger").forEach((el) => {
  el.addEventListener("click", () => {
    lbImg.src = el.dataset.src;
    lbCap.textContent = el.dataset.caption || "";
    lightbox.classList.add("open");
  });
});
document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// Video modal
const videoModal = document.getElementById("video-modal");
const videoBody = document.getElementById("video-modal-body");
function closeVideo() { videoModal.classList.remove("open"); videoBody.innerHTML = ""; }
document.getElementById("open-video-btn")?.addEventListener("click", () => {
  if (PORTFOLIO_VIDEO_URL) {
    videoBody.innerHTML = `<iframe src="${PORTFOLIO_VIDEO_URL}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    videoBody.innerHTML = `
      <h3 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:10px;">Portfolio Intro Video</h3>
      <p style="color:var(--text-muted);max-width:560px;margin:0 auto 18px;">
        Upload <code>Abu_Fahad_Biddut_Portfolio_Video_FINAL.mp4</code> to YouTube (Unlisted) or Google Drive and paste the embed URL into <code>PORTFOLIO_VIDEO_URL</code> in <code>script.js</code> to play it right here.
      </p>
      <a href="https://github.com/biddut-dev" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit GitHub Profile ↗</a>
    `;
  }
  videoModal.classList.add("open");
});
document.getElementById("video-close")?.addEventListener("click", closeVideo);
videoModal?.addEventListener("click", (e) => { if (e.target === videoModal) closeVideo(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeLightbox(); closeVideo(); }
});

// Toast helper
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Copy email
document.getElementById("copy-email")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast("Email copied to clipboard!");
  } catch {
    showToast(EMAIL);
  }
});

// Contact form (mailto composer for zero-backend GitHub Pages hosting)
document.getElementById("contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cf-name").value.trim();
  const from = document.getElementById("cf-email").value.trim();
  const msg = document.getElementById("cf-msg").value.trim();
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\n\n${msg}`);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  showToast("Opening your email app...");
});
