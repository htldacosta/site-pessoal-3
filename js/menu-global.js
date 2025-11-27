/* ----------------------------------------- */
/*      LÓGICA DO MENU RESPONSIVO             */

/* ----------------------------------------- */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// A verificação 'if (hamburger)' garante que o código não quebre em páginas futuras
if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links li a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  });
}
