const navbar = document.querySelector("nav");
const button = document.querySelector("nav button");
const scrollTrigger = 100;

document.addEventListener("scroll", (event) => {
  if (window.scrollY > scrollTrigger) {
    navbar.classList.add("nav-scroll");
    button.classList.add("btn-scroll");
  } else {
    navbar.classList.remove("nav-scroll");
    button.classList.remove("btn-scroll");
  }
});
