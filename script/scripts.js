const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");
const projectFilters = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-category]");
const projectResults = document.querySelector("#project-results");
const projectEmpty = document.querySelector(".project-empty");

document.documentElement.classList.add("js-enabled");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (projectFilters.length && projectCards.length && projectResults && projectEmpty) {
  projectFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedCategory = filter.dataset.projectFilter;
      let visibleCount = 0;

      projectFilters.forEach((button) => {
        button.setAttribute("aria-pressed", String(button === filter));
      });

      projectCards.forEach((card) => {
        const isVisible = selectedCategory === "all" || card.dataset.projectCategory === selectedCategory;
        card.hidden = !isVisible;
        visibleCount += Number(isVisible);
      });

      projectResults.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
      projectEmpty.hidden = visibleCount > 0;
    });
  });
}

if (menuToggle && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNavigation.classList.toggle("is-open", isOpen);
    document.documentElement.classList.toggle("menu-open", isOpen);
  };

  const closeMenu = () => setMenuOpen(false);

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !primaryNavigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("focusin", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !primaryNavigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });
}
