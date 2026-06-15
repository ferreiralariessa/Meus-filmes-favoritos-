function openPlayer(videoUrl) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    
    iframe.src = videoUrl;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Bloqueia scroll do fundo
}

function closePlayer() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    
    iframe.src = '';
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Libera scroll do fundo
}

// Fechar modal ao clicar fora do conteúdo
window.onclick = function(event) {
    const modal = document.getElementById('videoModal');
    if (event.target == modal) {
        closePlayer();
    }
}

// Adicionar efeito de clique nas categorias
const categories = document.querySelectorAll('.category');
categories.forEach(category => {
    category.addEventListener('click', () => {
        categories.forEach(c => c.classList.remove('active'));
        category.classList.add('active');
    });
});
