document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  // Header elevation & top scroll progress bar
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 18);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Mobile dropdown accordion support
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    trigger.addEventListener("click", (event) => {
      if (window.innerWidth <= 860) {
        const dropdown = item.querySelector(".dropdown-menu");
        if (dropdown && !item.classList.contains("open")) {
          event.preventDefault();
          dropdownItems.forEach((other) => {
            if (other !== item) other.classList.remove("open");
          });
          item.classList.add("open");
        }
      }
    });
  });

  // Close mobile menu when a link is selected
  if (navMenu && mobileToggle) {
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 860) {
          navMenu.classList.remove("active");
          mobileToggle.setAttribute("aria-expanded", "false");
          mobileToggle.textContent = "☰";
        }
      });
    });
  }

  // Interactive service tabs on Home page
  const serviceTabs = document.querySelectorAll(".service-tab-btn");
  const servicePanels = document.querySelectorAll(".service-tab-panel");

  if (serviceTabs.length && servicePanels.length) {
    serviceTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-tab");

        serviceTabs.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-selected", "false");
        });
        servicePanels.forEach((panel) => {
          panel.classList.remove("active");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const activePanel = document.getElementById(targetId);
        if (activePanel) {
          activePanel.classList.add("active");
        }
      });
    });
  }

  // Scroll-triggered reveal animations
  const revealElements = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealElements.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -36px 0px"
        }
      );

      revealElements.forEach((el) => observer.observe(el));
    }
  }
});
