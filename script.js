document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("#filterButtons button");
  const projectItems = document.querySelectorAll(".project-item");
  const navLinks = document.querySelectorAll("#navbarNav .nav-link");
  const navbarCollapseEl = document.getElementById("navbarNav");

  // Filter daftar proyek berdasarkan kategori
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-dark");
        b.classList.add("btn-outline-dark");
      });
      btn.classList.add("active", "btn-dark");
      btn.classList.remove("btn-outline-dark");

      const filterValue = btn.getAttribute("data-filter");

      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  // Tutup menu mobile otomatis setelah klik tautan navigasi
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapseEl && navbarCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapseEl);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Simulasi pengiriman form kontak
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm && formAlert) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formAlert.classList.remove("d-none");
      contactForm.reset();
    });
  }
});