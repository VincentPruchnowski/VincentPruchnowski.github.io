// Nav hamburger
const burger = document.querySelector("#burger-menu");
const ul = document.querySelector("nav ul");
const navLink = document.querySelectorAll(".nav-link");

// Open / close the menu
burger.addEventListener("click", () => {
  ul.classList.toggle("show");
});

// Close the menu when a link is clicked
navLink.forEach((link) =>
  link.addEventListener("click", () => {
    ul.classList.remove("show");
  }),
);
