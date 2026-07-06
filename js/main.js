document.addEventListener("DOMContentLoaded", () => {
  const darkModeBtn = document.getElementById("darkModeBtn");
  const adminLink = document.getElementById("adminLink");
  const logoutHomeBtn = document.getElementById("logoutHomeBtn");

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");

    if (darkModeBtn) {
      darkModeBtn.textContent = "Modo claro";
    }
  }

  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        darkModeBtn.textContent = "Modo claro";
      } else {
        localStorage.setItem("theme", "light");
        darkModeBtn.textContent = "Modo oscuro";
      }
    });
  }

  const isLogged = localStorage.getItem("adminLogged");
  const adminUser = localStorage.getItem("adminUser");

  if (adminLink && isLogged === "true") {
    if (adminUser) {
      const user = JSON.parse(adminUser);
      adminLink.textContent = `Admin: ${user.firstName}`;
    } else {
      adminLink.textContent = "Panel Admin";
    }

    adminLink.href = "admin.html";
    adminLink.classList.add("admin-active");
  }

  if (logoutHomeBtn) {
    if (isLogged === "true") {
      logoutHomeBtn.style.display = "inline-block";
    } else {
      logoutHomeBtn.style.display = "none";
    }

    logoutHomeBtn.addEventListener("click", () => {
      localStorage.removeItem("adminLogged");
      localStorage.removeItem("adminUser");

      window.location.reload();
    });
  }
});
