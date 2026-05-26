function goHome() {
  const depth = (location.pathname.match(/\/games\//g) || []).length;
  location.href = depth ? "../index.html" : "index.html";
}

function bindBack() {
  const el = document.getElementById("back");
  if (el) el.addEventListener("click", (e) => { e.preventDefault(); goHome(); });
}

document.addEventListener("DOMContentLoaded", bindBack);
