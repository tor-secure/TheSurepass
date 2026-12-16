document.addEventListener("DOMContentLoaded", function () {
  function setupToggle(buttonId, contentId) {
    var button = document.getElementById(buttonId);
    var content = document.getElementById(contentId);

    if (!button || !content) {
      return;
    }

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", function (event) {
      event.preventDefault();

      var isHidden =
        content.style.display === "none" || content.style.display === "";

      content.style.display = isHidden ? "block" : "none";
      button.textContent = isHidden ? "Read Less" : "Read More";
      button.setAttribute("aria-expanded", String(isHidden));
    });
  }

  setupToggle("toggleBtn", "textContent");
  setupToggle("toggleBtn1", "textContent1");
  setupToggle("toggleBtn2", "textContent2");
  setupToggle("togBtn", "Content");
  setupToggle("togBtn1", "Content1");
  setupToggle("togBtn2", "Content2");
  setupToggle("togBtn3", "Content3");
  setupToggle("togBtn4", "Content4");
  setupToggle("togBtn5", "Content5");
});
