const box = document.getElementById("box");
const startBtn = document.getElementById("startBtn");

function animateBox() {
  // Reset to original state
  box.style.left = "0";
  box.style.transform = "translateX(0)";
  box.style.width = "100px";
  box.style.height = "100px";
  box.style.backgroundColor = "#a8dadc";
  box.style.opacity = "1";

  // Step 1: Move to center
  setTimeout(() => {
    box.style.left = "50%";
    box.style.transform = "translateX(-50%)";
  }, 100);

  // Step 2: Increase height
  setTimeout(() => {
    box.style.height = "200px";
  }, 1100);

  // Step 3: Increase width
  setTimeout(() => {
    box.style.width = "200px";
  }, 2100);

  // Step 4: Change color to pastel pink
  setTimeout(() => {
    box.style.backgroundColor = "#ffb6b9";
  }, 3100);

  // Step 5: Fade slightly
  setTimeout(() => {
    box.style.opacity = "0.6";
  }, 4100);

  // Step 6: Move back to original
  setTimeout(() => {
    box.style.left = "0";
    box.style.transform = "translateX(0)";
    box.style.width = "100px";
    box.style.height = "100px";
    box.style.backgroundColor = "#a8dadc";
    box.style.opacity = "1";
  }, 6100);
}

// Run animation on button click
startBtn.addEventListener("click", animateBox);
