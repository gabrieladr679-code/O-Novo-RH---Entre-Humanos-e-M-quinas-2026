document.addEventListener("DOMContentLoaded", function () {

    const botao = document.getElementById("btnMensagem");

    if (botao) {
        botao.addEventListener("click", function () {

            alert("Você será direcionado para mais informações sobre Burnout.");

            window.open(
                "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sindrome-de-burnout",
                "_blank"
            );

        });
    }

    const elementos = document.querySelectorAll(
        ".card, .item, .prev-card, .sintoma, .sobre-card, .foto, .izabella-texto, .izabella-img"
    );

    function animarScroll() {

        elementos.forEach((elemento) => {

            const posicao = elemento.getBoundingClientRect().top;

            if (posicao < window.innerHeight - 100) {
                elemento.classList.add("mostrar");
            }

        });

    }

    window.addEventListener("scroll", animarScroll);

    animarScroll();

});