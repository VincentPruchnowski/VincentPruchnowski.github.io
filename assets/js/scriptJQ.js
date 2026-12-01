// Background navbar
let navlinks = document.querySelectorAll(".nav-link");
let logo = document.querySelector(".logo");

$(function () {
  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 50) {
      $(".header").addClass("active");

      logo.style.color = "#383838";
      navlinks.forEach((navlink) => {
        navlink.style.color = "#383838";
      });
    } else {
      $(".header").removeClass("active");
      let color = "#000";

      if (window.innerWidth > 480) {
        color = "#fff";
      }
      logo.style.color = color;
      navlinks.forEach((navlink) => {
        navlink.style.color = color;
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  let navlinks = document.querySelectorAll(".nav-link");
  navlinks.forEach((navlink) => {
    navlink.style.color = "#fff";
  });
  if (window.outerWidth < 480) {
    navlinks.forEach((navlink) => {
      navlink.style.color = "#000";
    });
  }
});

// HOVER
$("a").hover(
  function () {
    const isScrolled = $(".header").hasClass("active");
    const color =
      $(this).hasClass("nav-link") && isScrolled ? "#000" : "orange";
    $(this).css("color", color);
  },
  function () {
    if ($(this).hasClass("nav-link")) {
      const color = $(".header").hasClass("active")
        ? "#000"
        : window.outerWidth < 480
          ? "#000"
          : "#fff";
      $(this).css("color", color);
    } else {
      $(this).css("color", "");
    }
  },
);
