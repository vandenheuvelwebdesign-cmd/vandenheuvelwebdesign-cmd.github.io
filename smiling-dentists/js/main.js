(function () {
  // Highlight today in the hours table
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = days[new Date().getDay()];
  document.querySelectorAll(".hours-table tr[data-day]").forEach((row) => {
    if (row.getAttribute("data-day") === today) {
      row.classList.add("is-today");
      const firstCell = row.querySelector("td");
      if (firstCell && !firstCell.querySelector(".today-pill")) {
        const pill = document.createElement("span");
        pill.className = "today-pill";
        pill.textContent = "Today";
        firstCell.appendChild(pill);
      }
    }
  });

  // Mobile navigation toggle
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
