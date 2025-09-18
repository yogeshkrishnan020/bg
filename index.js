function applyColor(color) {
  document.body.style.backgroundColor = color;
  sessionStorage.setItem("THEME", color);
}

const stored = sessionStorage.getItem("THEME");
if (stored) {
  document.body.style.backgroundColor = stored;
  document.getElementById("Seclect Background").value = stored;
}
