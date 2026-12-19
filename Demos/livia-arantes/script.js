// ===== Formulário de contato =====
const formulario = document.querySelector('#formulario');

if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const dados = new FormData(formulario);
        const metragem = dados.get('metragem');
        const mensagem = dados.get('mensagem').trim();

        let texto = 'Olá, Lívia! Gostaria de conversar sobre um projeto.\n\n';
        texto += `*Nome:* ${dados.get('nome').trim()}\n`;
        texto += `*WhatsApp:* ${dados.get('telefone').trim()}\n`;
        texto += `*Imóvel:* ${dados.get('imovel')}`;

        // Os dois últimos campos são opcionais: só entram se foram preenchidos
        if (metragem) {
            texto += ` de ${metragem} m²`;
        }

        if (mensagem) {
            texto += `\n*Projeto:* ${mensagem}`;
        }

        const numero = '5511999999999';
        window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank');
    });
}

// ===== Menu do celular =====
const menuBotao = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');

if (menuBotao && menu) {

    menuBotao.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        menuBotao.setAttribute('aria-expanded', aberto);
        menuBotao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            menuBotao.setAttribute('aria-expanded', 'false');
            menuBotao.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

// =========================================================
// EXTRAS: animações de entrada e fotos em tela cheia
// =========================================================

const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Cabeçalho ganha sombra ao rolar =====
const topo = document.querySelector('.topo');

if (topo) {
    const atualizarTopo = () => topo.classList.toggle('rolado', window.scrollY > 20);
    window.addEventListener('scroll', atualizarTopo, { passive: true });
    atualizarTopo();
}

// ===== Blocos aparecem ao entrar na tela =====
const blocos = document.querySelectorAll(
    '.secao-cabeca, .sobre-foto, .sobre-texto, .projeto, .servico, .etapa, .depoimento figure, .contato-info, .formulario, .rodape-topo'
);

if (!menosMovimento && 'IntersectionObserver' in window) {

    // Itens lado a lado (projetos, serviços, etapas) aparecem em sequência
    blocos.forEach((bloco) => {
        bloco.classList.add('revelar');
        const irmaos = [...bloco.parentElement.children].filter((filho) => filho.matches('.projeto, .servico, .etapa'));
        const posicao = irmaos.indexOf(bloco);
        if (posicao > 0) {
            bloco.style.transitionDelay = `${(posicao % 4) * 0.12}s`;
        }
    });

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    blocos.forEach((bloco) => observador.observe(bloco));
}

// ===== Fotos dos projetos em tela cheia =====
const visor = document.querySelector('#visor');
const projetos = [...document.querySelectorAll('.projeto')];

if (visor && projetos.length && typeof visor.showModal === 'function') {

    const visorImagem = visor.querySelector('img');
    const visorLocal = visor.querySelector('figcaption span');
    const visorTitulo = visor.querySelector('figcaption strong');
    const visorContador = visor.querySelector('.visor-contador');
    let atual = 0;
    let botaoDeOrigem = null;

    // Mostra no visor o projeto de número "indice"
    const mostrar = (indice) => {
        atual = (indice + projetos.length) % projetos.length;
        const projeto = projetos[atual];
        const foto = projeto.querySelector('img');

        visorImagem.src = foto.src;
        visorImagem.alt = foto.alt;
        visorLocal.textContent = projeto.querySelector('.projeto-info span').textContent;
        visorTitulo.textContent = projeto.querySelector('.projeto-info h3').textContent;
        visorContador.textContent = `${atual + 1} / ${projetos.length}`;
    };

    // Cada projeto ganha um botão invisível por cima, que abre o visor
    projetos.forEach((projeto, indice) => {
        const nome = projeto.querySelector('h3').textContent;
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'projeto-ampliar';
        botao.setAttribute('aria-label', `Ampliar foto: ${nome}`);

        botao.addEventListener('click', () => {
            botaoDeOrigem = botao;
            mostrar(indice);
            visor.showModal();
        });

        projeto.append(botao);
    });

    visor.querySelector('.visor-anterior').addEventListener('click', () => mostrar(atual - 1));
    visor.querySelector('.visor-proxima').addEventListener('click', () => mostrar(atual + 1));
    visor.querySelector('.visor-fechar').addEventListener('click', () => visor.close());

    // Setas do teclado trocam a foto (o Esc já fecha sozinho)
    visor.addEventListener('keydown', (evento) => {
        if (evento.key === 'ArrowLeft') mostrar(atual - 1);
        if (evento.key === 'ArrowRight') mostrar(atual + 1);
    });

    // Clicar no fundo escuro, fora da foto e dos botões, fecha o visor
    visor.addEventListener('click', (evento) => {
        if (evento.target === visor) visor.close();
    });

    // Ao fechar, o foco volta para o projeto que foi aberto
    visor.addEventListener('close', () => {
        if (botaoDeOrigem) botaoDeOrigem.focus();
    });
}
