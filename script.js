const stacks = Array.from(document.querySelectorAll(".note-stack"));
const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)");

function closeAll(except = null) {
  stacks.forEach((stack) => {
    if (stack !== except) {
      stack.classList.remove("is-open");
    }
  });
}

stacks.forEach((stack) => {
  stack.tabIndex = 0;
  stack.setAttribute("role", "button");
  stack.setAttribute("aria-label", "Abrir y cerrar informacion relacionada");

  stack.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !stack.classList.contains("is-open");
    closeAll(stack);
    stack.classList.toggle("is-open", willOpen);
  });

  stack.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    const willOpen = !stack.classList.contains("is-open");
    closeAll(stack);
    stack.classList.toggle("is-open", willOpen);
  });

  if (pointerFine.matches) {
    stack.addEventListener("mouseenter", () => closeAll(stack));
  }
});

document.addEventListener("click", () => closeAll());
