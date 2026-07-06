document.addEventListener("DOMContentLoaded", () => {
  const darkModeBtn = document.getElementById("darkModeBtn");

  if (!darkModeBtn) return;

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    darkModeBtn.textContent = "Modo claro";
  }

  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      darkModeBtn.textContent = "Modo claro";
    } else {
      localStorage.setItem("theme", "light");
      darkModeBtn.textContent = "Modo oscuro";
      document.addEventListener("DOMContentLoaded", () => {
  const adminLink = document.getElementById("adminLink");

  if (!adminLink) return;

  const isLogged = localStorage.getItem("adminLogged");

  if (isLogged === "true") {
    adminLink.textContent = "Panel Admin";
    adminLink.href = "admin.html";
    adminLink.classList.add("admin-active");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const adminLink = document.getElementById("adminLink");

  if (!adminLink) return;

  const isLogged = localStorage.getItem("adminLogged");

  if (isLogged === "true") {
    adminLink.textContent = "Panel Admin";
    adminLink.href = "admin.html";
    adminLink.classList.add("admin-active");
  }
  document.addEventListener("DOMContentLoaded", () => {
  const adminLink = document.getElementById("adminLink");

  if (!adminLink) return;

  const isLogged = localStorage.getItem("adminLogged");
  const adminUser = localStorage.getItem("adminUser");

  if (isLogged === "true" && adminUser) {
    const user = JSON.parse(adminUser);

    adminLink.textContent = `Admin: ${user.firstName}`;
    adminLink.href = "admin.html";
    adminLink.classList.add("admin-active");
  }
});
