const toggleBtn = document.querySelector(".toggle-btn");
const historyToggleBtn = document.querySelector(".st");
const notificationBtn = document.querySelector(".notification");
const closeNotBtn = document.querySelector(".ncr");

toggleBtn.addEventListener("click", function () {
    document.querySelector(".layout1").classList.toggle("active"); 
    document.querySelector(".layout2").classList.toggle("active");
});


document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
        document.querySelector(".load-scr").classList.add("active");
    }, 1000);

});

notificationBtn.addEventListener("click", function () {
    document.querySelector(".notif-pp").classList.add("active");
});

closeNotBtn.addEventListener("click", function () {
    document.querySelector(".notif-pp").classList.remove("active");
});
