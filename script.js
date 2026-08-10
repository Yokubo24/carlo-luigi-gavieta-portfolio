const addresses = [
  { group: "campus", scope: "Main campus", segment: "VLAN 99 Management", network: "192.168.99.0/24", gateway: "192.168.99.1", status: "No overlap" },
  { group: "campus", scope: "Main campus", segment: "VLAN 100 Students", network: "10.0.0.0/20", gateway: "10.0.0.1", status: "No overlap" },
  { group: "campus", scope: "Main campus", segment: "VLAN 200 Data Center", network: "10.0.16.0/23", gateway: "10.0.16.1", status: "No overlap" },
  { group: "campus", scope: "Main campus", segment: "VLAN 300 Faculty", network: "10.0.18.0/23", gateway: "10.0.18.1", status: "No overlap" },
  { group: "campus", scope: "Main campus", segment: "VLAN 600 IT Support", network: "10.0.24.0/24", gateway: "10.0.24.1", status: "No overlap" },
  { group: "feu", scope: "FEU site", segment: "VLAN 99 Management", network: "10.10.99.0/24", gateway: "10.10.99.1", status: "No overlap" },
  { group: "feu", scope: "FEU site", segment: "VLAN 100 Students", network: "10.10.0.0/20", gateway: "10.10.0.1", status: "No overlap" },
  { group: "feu", scope: "FEU site", segment: "VLAN 200 Data Center", network: "10.10.16.0/23", gateway: "10.10.16.1", status: "No overlap" },
  { group: "feu", scope: "FEU site", segment: "Core2 to FEURouter", network: "10.255.255.0/30", gateway: "Point-to-point", status: "No overlap" },
  { group: "isp", scope: "ISP edge", segment: "Cable WAN", network: "201.201.201.128/29", gateway: "201.201.201.130", status: "No overlap" },
  { group: "isp", scope: "ISP edge", segment: "DSL WAN", network: "202.202.202.192/29", gateway: "202.202.202.194", status: "No overlap" },
  { group: "isp", scope: "Public services", segment: "TFTP", network: "120.98.52.48/29", gateway: "120.98.52.49", status: "No overlap" },
  { group: "isp", scope: "Public services", segment: "www.cisco.com", network: "122.5.128.24/29", gateway: "122.5.128.25", status: "No overlap" },
  { group: "isp", scope: "Public services", segment: "ISP2 DNS", network: "201.201.201.136/29", gateway: "201.201.201.137", status: "Adjacent, valid" },
  { group: "isp", scope: "Public services", segment: "ISP3 DNS", network: "203.203.203.0/29", gateway: "203.203.203.2", status: "Corrected" },
  { group: "ipv6", scope: "Main campus", segment: "Students IPv6", network: "2001:db8:acad:1::/64", gateway: "2001:db8:acad:1::1", status: "Configured" },
  { group: "ipv6", scope: "FEU site", segment: "Students IPv6", network: "2001:db8:acad:2::/64", gateway: "2001:db8:acad:2::1", status: "Configured" },
  { group: "ipv6", scope: "Enterprise transit", segment: "OSPFv3 serial link", network: "2001:db8:acad:ff::/64", gateway: "::1 / ::2", status: "Configured" },
];

const rows = document.querySelector("#address-rows");
const filterButtons = [...document.querySelectorAll(".segment")];

function renderAddresses(filter = "all") {
  if (!rows) return;
  const visible = filter === "all" ? addresses : addresses.filter((address) => address.group === filter);
  rows.innerHTML = visible.map((address) => {
    const statusClass = address.status === "No overlap" || address.status === "Configured" ? "status-pass" : "status-check";
    return `
      <tr>
        <td>${address.scope}</td>
        <td>${address.segment}</td>
        <td>${address.network}</td>
        <td>${address.gateway}</td>
        <td><span class="${statusClass}">${address.status}</span></td>
      </tr>
    `;
  }).join("");
}

if (rows) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderAddresses(button.dataset.filter);
    });
  });

  renderAddresses();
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
