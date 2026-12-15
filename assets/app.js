(() => {
  "use strict";

  // 1. Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // 2. Click-to-load YouTube facades with thumbnail fallback
  document.querySelectorAll(".yt-facade[data-video-id]").forEach((facade) => {
    const thumb = facade.querySelector("img");
    const videoId = facade.dataset.videoId;
    if (thumb && videoId) {
      thumb.addEventListener("error", () => {
        if (!thumb.dataset.fallbackApplied) {
          thumb.dataset.fallbackApplied = "1";
          thumb.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        }
      });
    }

    facade.addEventListener("click", () => {
      if (!videoId || facade.dataset.loaded === "1") return;
      facade.dataset.loaded = "1";
      const title = facade.dataset.title || "YouTube video player";
      const listId = facade.dataset.listId;
      const params = new URLSearchParams({ autoplay: "1", rel: "0" });
      if (listId) {
        params.set("list", listId);
      }
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      facade.innerHTML = "";
      facade.appendChild(iframe);
    });
  });

  // 3. Gallery category filter + accessible lightbox
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item[data-category]"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbBadge = document.getElementById("lightbox-badge");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbClose = document.getElementById("lightbox-close");

  let activeFilter = "all";
  let currentIndex = -1;
  let lastTrigger = null;

  const getVisibleItems = () =>
    galleryItems.filter((item) => !item.hidden);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      galleryItems.forEach((item) => {
        const match = activeFilter === "all" || item.dataset.category === activeFilter;
        item.hidden = !match;
      });
    });
  });

  const renderLightbox = (index) => {
    const visible = getVisibleItems();
    if (!visible.length || !lightbox || !lbImg || !lbBadge || !lbCaption) return;
    currentIndex = (index + visible.length) % visible.length;
    const item = visible[currentIndex];
    const img = item.querySelector("img");
    const tag = item.querySelector(".gallery-tag");
    const caption = item.querySelector(".gallery-caption");

    lbImg.src = item.dataset.full || (img ? img.src : "");
    lbImg.alt = img ? img.alt : "";
    lbBadge.textContent = tag ? tag.textContent.trim() : "";
    lbCaption.textContent = caption ? caption.textContent.trim() : "";
  };

  const openLightbox = (item) => {
    const visible = getVisibleItems();
    const index = visible.indexOf(item);
    if (index === -1 || !lightbox) return;
    lastTrigger = item;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lbImg) lbImg.src = "";
    if (lastTrigger) lastTrigger.focus();
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  if (lbPrev) {
    lbPrev.addEventListener("click", () => renderLightbox(currentIndex - 1));
  }
  if (lbNext) {
    lbNext.addEventListener("click", () => renderLightbox(currentIndex + 1));
  }
  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderLightbox(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderLightbox(currentIndex + 1);
    }
  });
})();
