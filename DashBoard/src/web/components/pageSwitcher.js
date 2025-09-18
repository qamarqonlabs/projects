// variables
const navLinks = document.getElementById("nav-links");
const navLinksToggler = document.getElementById("nav-links-toggler");
// adding dynamic links to the navbar
navLinks.innerHTML = data.map((item) => `<li>${item.heading}</li>`).join("");
// making the navBar Reactive
navLinksToggler.addEventListener("click", () => {
  navLinks.classList.toggle("shown-nav-links");
});
