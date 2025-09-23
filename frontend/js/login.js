document.addEventListener("DOMContentLoaded", () => {
  const pagina = window.location.pathname;

  if (pagina.includes("login.html")) {
    document.body.style.background = "#f0f0f0";
  }

});