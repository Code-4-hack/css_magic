const shape = document.getElementById("shape");
const btn = document.getElementById("magicBtn");

btn.addEventListener("click", () => {
  const randomRadius = Math.floor(Math.random() * 100) + "%";
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  shape.style.borderRadius = randomRadius;
  shape.style.background = randomColor;
});
