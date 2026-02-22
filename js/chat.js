const input = document.getElementById("msgInput");
const btn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");

btn.addEventListener("click", () => {
    const text = input.value.trim();

    if (text === "") return;

    const msg = document.createElement("div");
    msg.classList.add("message");
    msg.textContent = text;

    messages.appendChild(msg);

    messages.scrollTop = messages.scrollHeight;

    input.value = "";
});

input.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        btn.click();
    }
});
