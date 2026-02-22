// ---------- SISTEMA DE POSTS ----------

// abre popup
document.getElementById("add-post-btn").addEventListener("click", () => {
    document.getElementById("post-popup").style.display = "flex";
});

// fecha popup
document.getElementById("post-cancel").addEventListener("click", () => {
    document.getElementById("post-popup").style.display = "none";
});

// salva post
document.getElementById("post-save").addEventListener("click", () => {
    const text = document.getElementById("post-text").value;
    const imageInput = document.getElementById("post-image");

    if (!text && imageInput.files.length === 0) {
        alert("Escreva algo ou envie uma imagem.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const newPost = {
            text: text,
            image: event.target.result,
            user: "Anônimo",
            date: new Date().toLocaleString()
        };

        // salva no localStorage
        let posts = JSON.parse(localStorage.getItem("posts")) || [];
        posts.unshift(newPost);
        localStorage.setItem("posts", JSON.stringify(posts));

        location.reload(); // recarrega para atualizar a lista
    };

    if (imageInput.files.length > 0) {
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        // sem imagem
        const newPost = {
            text: text,
            image: null,
            user: "Anônimo",
            date: new Date().toLocaleString()
        };

        let posts = JSON.parse(localStorage.getItem("posts")) || [];
        posts.unshift(newPost);
        localStorage.setItem("posts", JSON.stringify(posts));

        location.reload();
    }
});

// ----------- CARREGAR POSTS NA TELA ------------
function loadPosts() {
    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const container = document.getElementById("posts-container");

    posts.forEach(post => {
        const div = document.createElement("div");
        div.id = "post";
        div.innerHTML = `
            <p style="align-self: baseline; margin: 0 0 12px 12px;">${post.user}</p>
            <div>
                ${post.image ? `<img src="${post.image}">` : ""}
            </div>
            <p>${post.text}</p>
        `;
        container.appendChild(div);
    });
}

loadPosts();


// Preview da imagem no popup
document.getElementById("post-image").addEventListener("change", function() {
    const file = this.files[0];
    const preview = document.getElementById("image-preview");

    if (!file) {
        preview.style.display = "none";
        preview.src = "";
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        preview.style.display = "block";
        preview.src = e.target.result;
    };

    reader.readAsDataURL(file);
});
