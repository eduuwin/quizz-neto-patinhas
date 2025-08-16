document.getElementById("enviar").addEventListener("click", calcularPontuacao);

function calcularPontuacao() {
    let pontos = 0;
    let total = 10;
    let respostasSelecionadas = document.querySelectorAll('input[type=radio]:checked');
    let resultadoDiv = document.getElementById('resultado');

    if (respostasSelecionadas.length < total) {
        alert("Por favor, responda todas as perguntas antes de enviar.");
        return;
    }

    respostasSelecionadas.forEach(resp => {
        pontos += parseInt(resp.value);
    });

    resultadoDiv.style.display = "block";
    if (pontos === total) {
        resultadoDiv.className = "result acerto";
        resultadoDiv.textContent = "Parabéns! Você acertou todas as perguntas 🎉";
    } else if (pontos >= total / 2) {
        resultadoDiv.className = "result acerto";
        resultadoDiv.textContent = `Muito bem! Você fez ${pontos} de ${total} pontos.`;
    } else {
        resultadoDiv.className = "result erro";
        resultadoDiv.textContent = `Você fez ${pontos} de ${total} pontos. Continue estudando!`;
    }
}
