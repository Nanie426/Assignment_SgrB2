const text = document.getElementById("rbw");

const colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
let i = 0;

setInterval(() => {
  text.style.color = colors[i];
  i = (i + 1) % colors.length;
}, 300);