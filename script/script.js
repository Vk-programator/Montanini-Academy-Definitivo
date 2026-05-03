function carregarPagina(pagina) {
    const conteudo = document.getElementById('page');

    fetch(`pages/${pagina}.html`)
        .then(response => response.text())
        .then(html => {
            conteudo.innerHTML = html;
        })
        .catch(err => console.error("Erro ao carregar:", err));
}

document.addEventListener('DOMContentLoaded', () => {
    carregarPagina('dashboard');
});

function abrirModal(op) {
    overlay = document.getElementById("modal");
    if (op == "abrir") {
        overlay.classList.add('active');
    }
    if (op == "fechar") {
        overlay.classList.remove('active')
    }
}