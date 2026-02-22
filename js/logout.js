document.getElementById("logout").addEventListener('click', function(e){
    e.preventDefault();
    window.location.href = "login.html";
})

document.querySelectorAll(".home").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "home.html";
    });
});
document.querySelectorAll(".feeds").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "feeds.html";
    });
});
document.querySelectorAll(".videos").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "videos.html";
    });
});
document.querySelectorAll(".amigos").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "amigos.html";
    });
});
document.querySelectorAll(".grupos").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "grupos.html";
    });
});
document.querySelectorAll(".perfil").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "perfil.html";
    });
});




