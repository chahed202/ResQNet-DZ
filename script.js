document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) AOS.init({ duration: 850, once: true, offset: 70 });
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      menuToggle.innerHTML = navLinks.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }
  const navbar = document.querySelector(".main-navbar");
  const updateNav = () => navbar && navbar.classList.toggle("scrolled", window.scrollY > 25);
  updateNav(); window.addEventListener("scroll", updateNav, { passive: true });

  const particles = document.getElementById("particles");
  if (particles) {
    for (let i = 0; i < 34; i++) {
      const dot = document.createElement("span");
      dot.className = "particle";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.animationDuration = `${12 + Math.random() * 18}s`;
      dot.style.animationDelay = `${-Math.random() * 25}s`;
      dot.style.opacity = `${.15 + Math.random() * .45}`;
      particles.appendChild(dot);
    }
  }

  const simulateBtn = document.getElementById("simulateBtn");
  if (simulateBtn) {
    let count = 0;
    simulateBtn.addEventListener("click", () => {
      count++;
      const countNode = document.getElementById("alertCount");
      const empty = document.getElementById("emptyState");
      const list = document.getElementById("alertList");
      if (countNode) countNode.textContent = String(count).padStart(2, "0");
      if (empty) empty.style.display = "none";
      if (list) {
        const item = document.createElement("div");
        item.className = "alert-item";
        item.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><div><b>تنبيه تجريبي #${String(count).padStart(3, "0")}</b><small>RQN-DJ-00${(count % 3) + 1} · ${new Date().toLocaleTimeString("ar-DZ")}</small></div>`;
        list.prepend(item);
      }
    });
  }
});