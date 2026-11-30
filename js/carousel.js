document.addEventListener("DOMContentLoaded", () => {

    const noticias = getNews();
    let indice = 0;

    if (noticias.length === 0) {
        document.getElementById("carousel").hidden = true;
        return;
    }

    function mostrarNoticia() {
        const noticia = noticias[indice];

        document.getElementById("carouselImage").src = noticia.image;
        document.getElementById("carouselTitle").textContent = noticia.title;
        document.getElementById("carouselDescription").textContent = noticia.description;
    }

    document.getElementById("nextBtn").addEventListener("click", () => {
        indice++;

        if (indice === noticias.length) {
            indice = 0;
        }

        mostrarNoticia();
    });

    document.getElementById("prevBtn").addEventListener("click", () => {
        indice--;

        if (indice < 0) {
            indice = noticias.length - 1;
        }

        mostrarNoticia();
    });

    mostrarNoticia();
});