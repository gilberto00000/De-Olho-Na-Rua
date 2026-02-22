document.getElementById("formLogin").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const user = usuarios.find(u => u.email === email && u.senha === senha);

    if (user) {
        localStorage.setItem("usuarioLogado", JSON.stringify(user));
        alert("Login realizado com sucesso!");
        window.location.href = "home.html";
    }else {
        alert("email ou senha incorretos!");
        return;
    }

});
