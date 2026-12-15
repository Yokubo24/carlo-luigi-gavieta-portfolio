const rows = document.querySelector("#address-rows");
const filterButtons = [...document.querySelectorAll(".segment")];

function filterAddresses(filter = "all") {
  if (!rows) return;
  rows.querySelectorAll("tr").forEach((row) => {
    row.hidden = filter !== "all" && row.dataset.group !== filter;
  });
}

if (rows) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      filterAddresses(button.dataset.filter);
    });
  });
}

const revealTargets = document.querySelectorAll(".section-heading, .topology-figure, .project-facts, .layer-list, .address-table-wrap, .proof-grid, .project-grid, .content-grid, .process-list, .contact-options, .resume-sheet");
revealTargets.forEach((target) => target.classList.add("reveal"));

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("visible"));
}

const printButton = document.querySelector("#print-resume");
if (printButton) {
  printButton.addEventListener("click", () => window.print());
}
