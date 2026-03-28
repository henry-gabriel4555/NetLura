// Alternância de tema
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    body.classList.toggle('light');

    // Alternar ícone
    if (body.classList.contains('light')) {
        themeIcon.src = 'assets/sun.png';
        themeIcon.alt = 'Ícone de sol';
    } else {
        themeIcon.src = 'assets/moon.png';
        themeIcon.alt = 'Ícone de lua';
    }
});

// Salvar perfil no localStorage ao clicar
const perfilEliane = document.getElementById('perfil-eliane');
perfilEliane.addEventListener('click', () => {
    localStorage.setItem('perfilAtivoNome', 'Eliane');
    localStorage.setItem('perfilAtivoImagem', '../../assets/perfil_1.jpg');
});
    