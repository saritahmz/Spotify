const imagens = document.querySelectorAll(
    ".feature-card img, .photo-grid img"
);

imagens.forEach(function(imagem) {

    imagem.addEventListener("click", function() {

        document.getElementById("mensagem-galeria").innerHTML =
            "Você selecionou: " + imagem.alt;

    });

});