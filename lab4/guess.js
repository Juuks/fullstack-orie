let numeroSecreto;
let tentativas;

function novoJogo() {
    numeroSecreto = Math.floor(Math.random() * 100);
    tentativas = 0;

    document.getElementById("chute").value = "";
    document.getElementById("chute").disabled = false;
    document.getElementById("mensagem").innerHTML = "Digite um número e clique em Chutar.";
    document.getElementById("tentativas").innerHTML = "Tentativas: 0";
    document.getElementById("caixa").style.setProperty("background-color", "#1e293b");
    document.getElementById("chute").focus();
}

function verificar() {
    let texto = document.getElementById("chute").value;
    let chute = Number(texto);
    let mensagem = document.getElementById("mensagem");

    if (texto == "" || chute < 0 || chute > 99 || !Number.isInteger(chute)) {
        mensagem.innerHTML = "Digite um número inteiro de 0 a 99!";
        return;
    }

    tentativas = tentativas + 1;
    document.getElementById("tentativas").innerHTML = "Tentativas: " + tentativas;

    if (chute > numeroSecreto) {
        mensagem.innerHTML = chute + " é muito alto. O número secreto é MENOR.";
        document.getElementById("caixa").style.setProperty("background-color", "red");
    } else if (chute < numeroSecreto) {
        mensagem.innerHTML = chute + " é muito baixo. O número secreto é MAIOR.";
        document.getElementById("caixa").style.setProperty("background-color", "red");
    } else {
        mensagem.innerHTML = "Acertou! O número era " + numeroSecreto + ".";
        document.getElementById("caixa").style.setProperty("background-color", "green");
        document.getElementById("chute").disabled = true;
    }

    document.getElementById("chute").value = "";
}

novoJogo();
