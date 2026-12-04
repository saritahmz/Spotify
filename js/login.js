function fazerLogin() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if (usuario === "admin" && senha === "1234") {
        mensagem.innerHTML = "Login realizado com sucesso!";
        mensagem.style.color = "#14863d";
    } else {
        mensagem.innerHTML = "Usuário ou senha incorretos!";
        mensagem.style.color = "#d00000";
    }
}
