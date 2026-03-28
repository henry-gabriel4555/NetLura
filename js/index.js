import { categories } from '../netflix-plataform-main/catalogo/js/data.js';
import { createCarousel } from '../netflix-plataform-main/catalogo/js/components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Modal
    const modal = document.getElementById('profile-modal');
    const modalName = document.getElementById('modal-name');
    const closeBtn = document.querySelector('.close');
    const profileMenu = document.querySelector('.profile-menu');

    if (profileMenu && modal && modalName) {
        profileMenu.addEventListener('click', () => {
            modalName.textContent = nomePerfil || 'Perfil';
            modal.style.display = 'block';
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
