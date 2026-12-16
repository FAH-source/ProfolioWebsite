document.addEventListener("DOMContentLoaded", () => {

    const themeButton = document.getElementById("themeToggle");
    let isDarkMode = false;

    const applyTheme = (isDark) => {
        isDarkMode = isDark;

        document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");

        document.body.classList.toggle("dark", isDark);

        localStorage.setItem("theme", isDark ? "dark" : "light");
    };

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        isDarkMode = savedTheme === "dark";
    } else {
        isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    applyTheme(isDarkMode);

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            applyTheme(!isDarkMode);
        });
    }

    
    const navLinks = document.querySelectorAll("#navLinks .nav-link");
    const currentFile = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {

        if (currentFile && link.getAttribute("href") === currentFile) {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        }

        link.addEventListener("click", () => {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });

    });

});
  