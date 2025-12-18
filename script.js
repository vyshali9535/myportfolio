const btn = document.getElementById("helloBtn");
const msgBox = document.getElementById("messageBox");

btn.addEventListener("click", function() {
  msgBox.textContent = "Hello Tarun! Welcome to my portfolio.";
  msgBox.style.display = "block"; // show the box
});