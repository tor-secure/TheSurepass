(function () {
  var menuIcon = document.querySelector(".menu-icon");
  var navMenu = document.getElementById("nav-menu");

  if (!menuIcon || !navMenu) {
    return;
  }

  var isMenuOpen = false;

  function setOpen(open) {
    isMenuOpen = open;
    menuIcon.setAttribute("aria-expanded", String(open));
    menuIcon.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    navMenu.style.display = open ? "flex" : "none";
  }

  function checkScreenSize() {
    if (window.innerWidth <= 1000) {
      menuIcon.style.display = "block";
      navMenu.style.flexDirection = "column";
      navMenu.style.position = "absolute";
      navMenu.style.top = "100%";
      navMenu.style.right = "0";
      navMenu.style.left = "0";
      navMenu.style.backgroundColor = "#3a7a36";
      navMenu.style.width = "100%";
      navMenu.style.padding = "1rem";
      navMenu.style.display = isMenuOpen ? "flex" : "none";
    } else {
      menuIcon.style.display = "none";
      navMenu.style.display = "flex";
      navMenu.style.flexDirection = "row";
      navMenu.style.position = "static";
      navMenu.style.width = "auto";
      navMenu.style.padding = "5px";
    }
  }

  menuIcon.addEventListener("click", function () {
    setOpen(!isMenuOpen);
  });

  navMenu.addEventListener("click", function (event) {
    if (event.target.tagName === "A" && window.innerWidth <= 1000) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen) {
      setOpen(false);
      menuIcon.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!isMenuOpen) {
      return;
    }
    if (navMenu.contains(event.target) || menuIcon.contains(event.target)) {
      return;
    }
    setOpen(false);
  });

  window.addEventListener("resize", checkScreenSize);
  checkScreenSize();
})();
