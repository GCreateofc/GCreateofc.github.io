// Menu mobile (hambúrguer): cria o botão e abre/fecha o menu do cabeçalho.
document.addEventListener('DOMContentLoaded', () => {
    const cabecalho = document.querySelector('header');
    const menu = cabecalho && cabecalho.querySelector('nav');

    if (!menu) return;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'menu-toggle';
    botao.setAttribute('aria-label', 'Abrir menu');
    botao.setAttribute('aria-expanded', 'false');
    botao.innerHTML = '<span></span><span></span><span></span>';

    menu.parentElement.appendChild(botao);
    menu.parentElement.classList.add('menu-pai');
    cabecalho.classList.add('tem-menu');

    // O painel abre abaixo do cabeçalho, que precisa ser a referência de posição
    if (getComputedStyle(cabecalho).position === 'static') {
        cabecalho.style.position = 'relative';
    }

    const definir = (aberto) => {
        cabecalho.classList.toggle('menu-aberto', aberto);
        botao.setAttribute('aria-expanded', String(aberto));
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    };

    botao.addEventListener('click', () => definir(!cabecalho.classList.contains('menu-aberto')));

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => definir(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cabecalho.classList.contains('menu-aberto')) {
            definir(false);
            botao.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) definir(false);
    });
});
