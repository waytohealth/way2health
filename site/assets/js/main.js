// Navigation: only one mega menu open at a time; close menus when the width changes.
const menus = [...document.querySelectorAll(".nav-menu .toggle-input")];
const mobileToggle = document.querySelector("#mobile-nav-toggle");

menus.forEach((menu) =>
  menu.addEventListener("change", () => {
    menus.forEach((other) => {
      if (other !== menu) other.checked = false;
    });
  })
);

let width = window.innerWidth;
window.addEventListener("resize", () => {
  // iOS fires resize on scroll, so ignore events that do not change the width.
  if (window.innerWidth === width) return;
  width = window.innerWidth;
  [mobileToggle, ...menus].forEach((toggle) => {
    if (toggle) toggle.checked = false;
  });
});

// Project portfolio: filter by status and search text.
const grid = document.querySelector("#project-grid");
if (grid) {
  const items = [...grid.querySelectorAll(".grid-item")].map((el) => ({
    el,
    text: el.textContent.toLowerCase(),
  }));
  const filters = document.querySelector("#filters");
  const search = document.querySelector("#quicksearch");
  let status = "";

  const apply = () => {
    const query = search.value.trim().toLowerCase();
    items.forEach(({ el, text }) => {
      el.hidden = !((!status || el.matches(status)) && text.includes(query));
    });
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    status = button.dataset.filter ?? "";
    filters.querySelector(".active")?.classList.remove("active");
    button.classList.add("active");
    apply();
  });
  search.addEventListener("input", apply);
}

// Netlify Identity: send editors to the CMS after they log in.
window.addEventListener("load", () => {
  const identity = window.netlifyIdentity;
  identity?.on("init", (user) => {
    if (!user) identity.on("login", () => (document.location.href = "/admin/"));
  });
});
