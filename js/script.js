document.getElementById('options').addEventListener('click', function(){
    var menu = document.getElementById('dropdown-options');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

document.querySelectorAll("#config").forEach(el => {
    el.addEventListener("click", function(e) {
        e.preventDefault();
        window.location.href = "config.html";
    });
});

