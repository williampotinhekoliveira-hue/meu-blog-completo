const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {

    let curtiu = false;

    botao.addEventListener("click", botaoClicado);

    function botaoClicado() {

        console.log("Botão clicado!");

        let texto = botao.querySelector("span");

        if (curtiu === false) {

            texto.textContent++;

            curtiu = true;

            botao.style.backgroundColor = "#183C63";
            botao.style.color = "#FFFFFF";

        } else {

            texto.textContent--;

            curtiu = false;

            botao.style.backgroundColor = "";
            botao.style.color = "";

        }

    }

});