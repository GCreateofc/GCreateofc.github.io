// ===== Formulário de contato: abre o WhatsApp com a mensagem pronta =====
const formulario = document.querySelector('#formulario');

if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        // Impede o formulário de recarregar a página
        evento.preventDefault();

        // Pega o que a pessoa preencheu em cada campo
        const nome = formulario.nome.value.trim();
        const telefone = formulario.telefone.value.trim();
        const area = formulario.area.value;
        const mensagem = formulario.mensagem.value.trim();

        // Monta o texto da mensagem, uma informação por linha
        let texto = `Olá! Gostaria de agendar uma consulta.\n\n`;
        texto += `*Nome:* ${nome}\n`;
        texto += `*Telefone:* ${telefone}\n`;
        texto += `*Área:* ${area}`;

        if (mensagem) {
            texto += `\n*Caso:* ${mensagem}`;
        }

        // Número de exemplo das demos
        const numero = '5511999999999';
        const link = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

        // Abre o WhatsApp numa nova aba
        window.open(link, '_blank');
    });
}

// ===== Menu do celular =====
const menuBotao = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');

if (menuBotao && menu) {

    // Abre ou fecha o menu ao tocar no botão
    menuBotao.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        menuBotao.setAttribute('aria-expanded', aberto);
        menuBotao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });

    // Fecha o menu quando a pessoa escolhe um link
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            menuBotao.setAttribute('aria-expanded', 'false');
            menuBotao.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

// ===== Animações =====

// Verdadeiro se a pessoa ativou "reduzir movimento" no aparelho
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- 1. Cabeçalho que muda ao rolar -----
const topo = document.querySelector('.topo');

if (topo) {
    const atualizarTopo = () => {
        topo.classList.toggle('rolado', window.scrollY > 40);
    };

    atualizarTopo(); // caso a página já abra no meio (ao recarregar)
    window.addEventListener('scroll', atualizarTopo, { passive: true });
}

// ----- 2. Blocos que aparecem ao rolar -----
// Lista dos blocos que vão aparecer suavemente
const blocos = document.querySelectorAll(
    '.secao-topo, .area, .escritorio-texto, .socio, .etapa, .pergunta, .contato-info, .formulario'
);

if (blocos.length && 'IntersectionObserver' in window && !semMovimento) {

    // O observador avisa quando um bloco entra na tela
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target); // anima só uma vez
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    blocos.forEach((bloco) => {
        // Blocos lado a lado aparecem em sequência: o 2º espera um pouco, o 3º um pouco mais...
        const irmaos = [...bloco.parentElement.children].filter((el) => el.matches('.area, .socio, .etapa, .pergunta'));
        const posicao = irmaos.indexOf(bloco);

        if (posicao > 0) {
            bloco.style.transitionDelay = `${(posicao % 4) * 0.1}s`;
        }

        bloco.classList.add('revelar');
        observador.observe(bloco);
    });
}

// ----- 3. Contador nos números do escritório -----
const numeros = document.querySelectorAll('.numero strong');

// Faz um número contar de 0 até o valor final
const contar = (elemento) => {
    const textoFinal = elemento.textContent.trim();        // ex.: "15+"
    const valorFinal = parseInt(textoFinal, 10);            // 15
    const sufixo = textoFinal.replace(String(valorFinal), ''); // "+"
    const duracao = 1600; // milissegundos
    let inicio = null;

    const passo = (agora) => {
        if (!inicio) inicio = agora;
        const progresso = Math.min((agora - inicio) / duracao, 1);

        // Começa rápido e desacelera no final
        const suavizado = 1 - Math.pow(1 - progresso, 3);

        elemento.textContent = Math.round(valorFinal * suavizado) + sufixo;

        if (progresso < 1) {
            requestAnimationFrame(passo);
        }
    };

    requestAnimationFrame(passo);
};

if (numeros.length && 'IntersectionObserver' in window && !semMovimento) {
    const observadorNumeros = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                contar(entrada.target);
                observadorNumeros.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.6 });

    numeros.forEach((numero) => observadorNumeros.observe(numero));
}
