const form = document.getElementById("form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let confirmar = document.getElementById("confirmar").value;
    let mensagem = document.getElementById("mensagem");

    if (nome == "") {
        mensagem.innerText = "Digite seu nome.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        mensagem.innerText = "Digite um e-mail válido.";
        return;
    }

    if (senha.length < 6) {
        mensagem.innerText = "A senha deve ter 6 caracteres.";
        return;
    }

    if (senha != confirmar) {
        mensagem.innerText = "As senhas não são iguais.";
        return;
    }

    mensagem.style.color = "green";
    mensagem.innerText = "Cadastro realizado!";
});
