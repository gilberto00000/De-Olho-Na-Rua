document.getElementById("formCadastro").addEventListener("submit", function (e) {
    e.preventDefault();


    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const nome1 = nome;

    let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");


    if (usuarios.some(u => u.email === email)) {
        alert("Email já cadastrado!");
        return;
    }


    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));


    // Salva o nome do usuário para exibir no perfil
    localStorage.setItem("nomeUsuario", nome1);




    alert("Cadastro realizado com sucesso!");

});
