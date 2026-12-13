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

    // Leva o botão de destaque do cabeçalho para dentro do menu do celular
    const cta = cabecalho.querySelector('.btn-header');
    if (cta) {
        const copia = cta.cloneNode(true);
        copia.className = 'menu-cta';
        const lista = menu.querySelector('ul');
        if (lista) {
            const item = document.createElement('li');
            item.className = 'menu-cta-item';
            item.appendChild(copia);
            lista.appendChild(item);
        } else {
            copia.classList.add('menu-cta-item');
            menu.appendChild(copia);
        }
    }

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
        if (window.innerWidth > 991) definir(false);
    });
});

// Cabeçalho fixo: ganha fundo escuro depois que a página rola
document.addEventListener('DOMContentLoaded', () => {
    const cabecalho = document.querySelector('.header');
    if (!cabecalho) return;
    const atualizar = () => cabecalho.classList.toggle('scrolled', window.scrollY > 40);
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
});
