document.addEventListener("DOMContentLoaded", () => {
  const basePath = getBasePath();

  loadComponent(
    "#header",
    `${basePath}/header.html`,
    initNavbar
  );

  loadComponent(
    "#footer",
    `${basePath}/footer.html`
  );
});

async function loadComponent(selector, file, callback) {
  const target = document.querySelector(selector);

  if (!target) {
    console.warn(`Include target not found: ${selector}`);
    return;
  }

  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`Failed to load ${file}`);
    }

    target.innerHTML = await response.text();

    if (typeof callback === "function") {
      callback();
    }
  } catch (err) {
    console.error(err);
  }
}

function getBasePath() {
  const depth = window.location.pathname
    .split("/")
    .filter(Boolean)
    .length;

  return depth > 1 ? "../".repeat(depth - 1) : "/";
}

function initNavbar() {
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (!mobileMenu || !navLinks) {
    console.warn("Navbar elements not found");
    return;
  }

  mobileMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    navLinks.classList.toggle("active");
  });


  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });
}
