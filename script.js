// -------- Navbar: mark current page --------
(function highlightActive() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("header .nav a").forEach(a => {
    const href = a.getAttribute("href");
    if ((path === "" && href === "index.html") || href === path) {
      a.classList.add("active");
    }
  });
})();

// -------- Hero Carousel (only on pages that have .carousel) --------
(function carouselInit() {
  const root = document.querySelector(".carousel");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll(".slide"));
  const dotsWrap = root.querySelector(".carousel-controls");
  let idx = 0, timer;

  function go(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === idx));
    if (dotsWrap) {
      dotsWrap.querySelectorAll(".dot").forEach((d, n) => d.classList.toggle("active", n === idx));
    }
  }

  // dots
  if (dotsWrap) {
    slides.forEach((_, n) => {
      const b = document.createElement("button");
      b.className = "dot" + (n === 0 ? " active" : "");
      b.addEventListener("click", () => { go(n); reset(); });
      dotsWrap.appendChild(b);
    });
  }

  function next() { go(idx + 1); }
  function reset() { clearInterval(timer); timer = setInterval(next, 5000); }
  go(0); reset();
})();

// -------- Contact form auto-response (only on contact page) --------
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const msg = document.getElementById("responseMessage");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Thank you. We will contact you shortly.";
    form.reset();
  });
})();
