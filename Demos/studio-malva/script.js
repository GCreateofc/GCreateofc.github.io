// ========== Abas de serviços ==========
const abas = document.querySelectorAll('.aba');
const paineis = document.querySelectorAll('.painel');

function ativarAba(aba) {
    abas.forEach((item) => {
        const ativa = item === aba;
        item.classList.toggle('ativa', ativa);
        item.setAttribute('aria-selected', ativa);
        item.tabIndex = ativa ? 0 : -1;
    });

    paineis.forEach((painel) => {
        painel.hidden = painel.id !== aba.getAttribute('aria-controls');
    });
}

abas.forEach((aba, indice) => {
    aba.addEventListener('click', () => ativarAba(aba));

    // Setas do teclado trocam de aba, como em um app
    aba.addEventListener('keydown', (evento) => {
        if (evento.key !== 'ArrowRight' && evento.key !== 'ArrowLeft') return;

        const passo = evento.key === 'ArrowRight' ? 1 : -1;
        const proxima = abas[(indice + passo + abas.length) % abas.length];
        ativarAba(proxima);
        proxima.focus();
    });
});

// ========== Comparador antes e depois ==========
const comparador = document.querySelector('.comparador');

if (comparador) {
    const controle = comparador.querySelector('.comparador-controle');

    controle.addEventListener('input', () => {
        comparador.style.setProperty('--posicao', controle.value + '%');
    });
}

// ========== Carrossel de depoimentos ==========
const carrossel = document.querySelector('.carrossel');
const botoesCarrossel = document.querySelectorAll('.carrossel-botao');

if (carrossel) {
    botoesCarrossel.forEach((botao) => {
        botao.addEventListener('click', () => {
            // Anda exatamente um cartão (largura + espaço entre eles)
            const cartao = carrossel.querySelector('.depoimento');
            const espaco = parseFloat(getComputedStyle(carrossel).columnGap);
            const passo = cartao.offsetWidth + espaco;

            carrossel.scrollBy({ left: passo * Number(botao.dataset.direcao) });
        });
    });

    // Apaga a seta quando chega no começo ou no fim
    function atualizarBotoes() {
        const fim = carrossel.scrollWidth - carrossel.clientWidth;
        botoesCarrossel[0].disabled = carrossel.scrollLeft <= 4;
        botoesCarrossel[1].disabled = carrossel.scrollLeft >= fim - 4;
    }

    carrossel.addEventListener('scroll', atualizarBotoes);
    atualizarBotoes();
}

// ========== Agendamento pelo WhatsApp ==========
const formAgendar = document.querySelector('#form-agendar');

if (formAgendar) {
    const campoData = formAgendar.querySelector('#data');
    const campoHorario = formAgendar.querySelector('#horario');

    // Não deixa escolher dias que já passaram (en-CA escreve a data como 2026-12-22)
    campoData.min = new Date().toLocaleDateString('en-CA');

    // Primeiro e último horário de início em cada dia (0 = domingo ... 6 = sábado)
    const expediente = {
        2: ['09:00', '19:30'],
        3: ['09:00', '19:30'],
        4: ['09:00', '19:30'],
        5: ['09:00', '19:30'],
        6: ['08:00', '17:30'],
    };

    function validarDataEHorario() {
        campoData.setCustomValidity('');
        campoHorario.setCustomValidity('');

        if (!campoData.value) return;

        const dia = new Date(campoData.value + 'T12:00').getDay();
        const horas = expediente[dia];

        if (!horas) {
            campoData.setCustomValidity('Fechamos aos domingos e às segundas. Escolha de terça a sábado.');
            return;
        }

        if (campoHorario.value && (campoHorario.value < horas[0] || campoHorario.value > horas[1])) {
            campoHorario.setCustomValidity(`Nesse dia, o atendimento começa entre ${horas[0]} e ${horas[1]}.`);
        }
    }

    campoData.addEventListener('change', validarDataEHorario);
    campoHorario.addEventListener('change', validarDataEHorario);

    formAgendar.addEventListener('submit', (evento) => {
        evento.preventDefault();
        validarDataEHorario();
        if (!formAgendar.reportValidity()) return;

        const dados = new FormData(formAgendar);
        const dataBR = dados.get('data').split('-').reverse().join('/');

        const linhas = [
            'Olá, Studio Malva! Quero agendar um horário.',
            '',
            `*Nome:* ${dados.get('nome')}`,
            `*Serviço:* ${dados.get('servico')}`,
            `*Profissional:* ${dados.get('profissional')}`,
            `*Data:* ${dataBR} às ${dados.get('horario')}`,
        ];

        const obs = dados.get('obs').trim();
        if (obs) linhas.push(`*Observações:* ${obs}`);

        const url = 'https://wa.me/5511999999999?text=' + encodeURIComponent(linhas.join('\n'));
        window.open(url, '_blank', 'noopener');
    });
}

// ========== Menu do celular ==========
const menuBotao = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');

if (menuBotao && menu) {
    function alternarMenu(abrir) {
        menu.classList.toggle('aberto', abrir);
        menuBotao.setAttribute('aria-expanded', abrir);
        menuBotao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    }

    menuBotao.addEventListener('click', () => {
        alternarMenu(!menu.classList.contains('aberto'));
    });

    // Fecha ao escolher uma seção
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => alternarMenu(false));
    });

    // Fecha com a tecla Esc e devolve o foco ao botão
    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
            alternarMenu(false);
            menuBotao.focus();
        }
    });
}

// =========================================================
// EXTRAS: animações de entrada
// =========================================================

const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ========== Topo ganha sombra ao rolar ==========
const topo = document.querySelector('.topo');

if (topo) {
    const atualizarTopo = () => topo.classList.toggle('rolado', window.scrollY > 20);
    window.addEventListener('scroll', atualizarTopo, { passive: true });
    atualizarTopo();
}

// ========== Blocos aparecem ao entrar na tela ==========
const blocos = document.querySelectorAll(
    '.secao-topo, .abas, .resultados-texto, .comparador, .profissional, .noivas-foto, .noivas-texto, .depoimentos-topo, .carrossel, .agendar-info, .agendar-form, .rodape-grade'
);

if (!menosMovimento && 'IntersectionObserver' in window) {
    blocos.forEach((bloco) => {
        bloco.classList.add('revelar');

        // As profissionais da equipe aparecem uma depois da outra
        if (bloco.matches('.profissional')) {
            const posicao = [...bloco.parentElement.children].indexOf(bloco);
            bloco.style.transitionDelay = `${posicao * 0.15}s`;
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
