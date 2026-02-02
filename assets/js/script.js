'use strict';

/* sidebar toggle */
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  sidebar.classList.toggle("active");
});

/* pages switch */
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link, i) => {
  link.addEventListener("click", function () {
    pages.forEach(page => page.classList.remove("active"));
    navigationLinks.forEach(nav => nav.classList.remove("active"));

    pages[i].classList.add("active");
    navigationLinks[i].classList.add("active");
  });
});

/* portfolio filter */
const filterButtons = document.querySelectorAll("[data-filter-btn]");
const projectItems = document.querySelectorAll("[data-filter-item]");
const select = document.querySelector("[data-select]");
const selectValue = document.querySelector("[data-selecct-value]");
const selectItems = document.querySelectorAll("[data-select-item]");

filterButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    filterButtons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");

    let selected = this.textContent.toLowerCase();

    projectItems.forEach(item => {
      if (selected === "all" || item.dataset.category === selected) {
        item.classList.add("active");
        item.classList.remove("hide");
      } else {
        item.classList.remove("active");
        item.classList.add("hide");
      }
    });
  });
});

/* portfolio filter dropdown */
select.addEventListener("click", function () {
  this.classList.toggle("active");
});

selectItems.forEach(item => {
  item.addEventListener("click", function () {
    let selected = this.textContent;
    selectValue.textContent = selected;
    select.classList.remove("active");

    selected = selected.toLowerCase();

    projectItems.forEach(project => {
      if (selected === "all" || project.dataset.category === selected) {
        project.classList.add("active");
        project.classList.remove("hide");
      } else {
        project.classList.remove("active");
        project.classList.add("hide");
      }
    });
  });
});
