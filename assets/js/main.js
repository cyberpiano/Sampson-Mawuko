// Site interactions. Contact and social URLs live in site-config.js.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menu && nav) menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    menu.innerHTML = nav.classList.contains("open") ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => nav?.classList.remove("open")));
  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const config = window.SAMPSON_CONFIG || {};
  const wa = config.whatsappNumber || "";
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    if (wa) {
      link.href = `https://wa.me/${wa}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.addEventListener("click", e => {
        e.preventDefault();
        alert("Add Sampson's WhatsApp number in assets/js/site-config.js to activate this link.");
      });
    }
  });

  document.querySelectorAll(".whatsapp-form").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    if (!wa) {
      alert("This enquiry form is ready. Add Sampson's WhatsApp number in assets/js/site-config.js to activate submissions.");
      return;
    }
    const data = new FormData(form);
    const details = [...data.entries()]
      .map(([k, v]) => [k, String(v).trim()])
      .filter(([, v]) => v.length > 0)
      .map(([k, v]) => `${k.charAt(0).toUpperCase() + k.slice(1)}: ${v}`);
    const lines = ["Hello Sampson, I'd like to make an enquiry.", ...details];
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }));

  const socialMap = [
    [".fa-instagram", config.instagramUrl],
    [".fa-tiktok", config.tiktokUrl],
    [".fa-youtube", config.youtubeUrl]
  ];
  socialMap.forEach(([iconSelector, url]) => {
    if (!url) return;
    document.querySelectorAll(`.social-links a, .social-large a`).forEach(link => {
      if (link.querySelector(iconSelector)) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });
  });

  // Promo video gallery filter
  const videoGroups = document.querySelectorAll(".video-group[data-platform-group]");
  if (videoGroups.length) {
    document.querySelectorAll(".video-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        document.querySelectorAll(".video-filter-btn").forEach(b => b.classList.toggle("is-active", b === btn));
        videoGroups.forEach(group => {
          group.hidden = filter !== "all" && group.dataset.platformGroup !== filter;
        });
      });
    });
  }

  // Subtle scroll reveal
  const revealItems = document.querySelectorAll(".offering-card, .experience-row, .lesson-cards article, .service-detail, .intro-grid, .section-heading, .video-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(el => { el.classList.add("reveal"); observer.observe(el); });
  }
});
