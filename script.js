const envelope = document.getElementById("envelope");
const instrucao = document.getElementById("instrucao");

envelope.addEventListener("click", () => {
    envelope.classList.toggle("aberto");

    if (envelope.classList.contains("aberto")) {
        instrucao.textContent = "Uma surpresa feita com amor ♥";
    } else {
        instrucao.textContent = "Clique no envelope para abrir 💌";
    }

});