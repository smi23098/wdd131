// Grab the theme selector and body
const themeSelector = document.querySelector("#theme");
const body = document.querySelector("body");
const logo = document.querySelector("#logo");

function changeTheme() {
  // Check selected value
  if (themeSelector.value === "dark") {
    body.classList.add("dark");
    logo.src = "images/byui-logo-white.png"; // white logo for dark theme
  } else {
    body.classList.remove("dark");
    logo.src = "images/byui-logo-blue.png"; // blue logo for light theme
  }
}

// Run function whenever user changes dropdown
themeSelector.addEventListener("change", changeTheme);
