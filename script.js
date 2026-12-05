
const btn = document.getElementById("themeBtn");

btn.addEventListener("click", function () {
    let dark = document.body.getAttribute("data-theme") === "dark";

    document.body.setAttribute("data-theme", dark ? "light" : "dark");

    btn.textContent = dark ? "🌙 Switch Theme" : "☀️ Light Mode";
});
