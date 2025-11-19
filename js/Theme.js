const toggleSheet = document.querySelector(".toggle-m");
const body = document.body;

// LocalStorage-dan tema məlumatını oxu
const savedTheme = localStorage.getItem("theme");

// Saxlanmış tema varsa, onu tətbiq et
if (savedTheme === "dark") {
  body.classList.add("dark");
} else {
  body.classList.remove("dark");
}

// Düğməyə klik zamanı tema dəyişsin və yadda qalsın
toggleSheet.addEventListener("click", () => {
  body.classList.toggle("dark");

  // Mövcud vəziyyəti yadda saxla
  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
