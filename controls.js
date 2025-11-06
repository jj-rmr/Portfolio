document.addEventListener("DOMContentLoaded", () => {
  const left = document.querySelector(".chevron.left");
  const right = document.querySelector(".chevron.right");
  const sample = document.querySelector(".sample-area");

  left.addEventListener("click", () => {
    if (!left.classList.contains("active")) return;
    sample.scrollTo({ left: 0, behavior: "smooth" });
    left.classList.remove("active");
    right.classList.add("active");
  });

  right.addEventListener("click", () => {
    if (!right.classList.contains("active")) return;
    sample.scrollTo({ left: sample.scrollWidth, behavior: "smooth" });
    right.classList.remove("active");
    left.classList.add("active");
  });
});
