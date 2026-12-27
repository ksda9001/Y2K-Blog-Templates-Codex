const shelf = document.querySelector(".shelf");
const controls = document.querySelectorAll("[data-view]");
for (const button of controls) {
  button.addEventListener("click", () => {
    shelf.classList.toggle("list", button.dataset.view === "list");
    for (const control of controls) {
      control.setAttribute("aria-pressed", control === button);
    }
  });
}
