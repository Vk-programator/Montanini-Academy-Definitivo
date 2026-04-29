function carregarPagina(pagina){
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