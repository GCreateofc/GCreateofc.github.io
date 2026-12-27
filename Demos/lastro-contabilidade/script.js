// ---------- Simulador de regime ----------
const simulador = document.querySelector('#simulador-form');

if (simulador) {
    const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

    // Faixas do Simples: [limite anual, alíquota, valor a deduzir]
    const faixas = {
        servicos: [[180000, 0.06, 0], [360000, 0.112, 9360], [720000, 0.135, 17640], [1800000, 0.16, 35640], [3600000, 0.21, 125640], [4800000, 0.33, 648000]],
        comercio: [[180000, 0.04, 0], [360000, 0.073, 5940], [720000, 0.095, 13860], [1800000, 0.107, 22500], [3600000, 0.143, 87300], [4800000, 0.19, 378000]]
    };
    const presumido = { servicos: 0.1633, comercio: 0.1133 };
    const DAS_MEI = 82;
    const LIMITE_MEI = 81000;

    const campo = document.querySelector('#faturamento');
    const saida = document.querySelector('#faturamento-valor');
    const economia = document.querySelector('#economia');

    function calcularSimples(mensal, atividade) {
        const anual = mensal * 12;
        const [, aliquota, deducao] = faixas[atividade].find(faixa => anual <= faixa[0]);
        const aliquotaEfetiva = (anual * aliquota - deducao) / anual;
        return mensal * aliquotaEfetiva;
    }

    function atualizar() {
        const mensal = Number(campo.value);
        const atividade = simulador.atividade.value;

        const valores = {
            mei: mensal * 12 <= LIMITE_MEI ? DAS_MEI : null,
            simples: calcularSimples(mensal, atividade),
            presumido: mensal * presumido[atividade]
        };

        const validos = Object.values(valores).filter(valor => valor !== null);
        const menor = Math.min(...validos);
        const maior = Math.max(...validos);

        saida.textContent = moeda.format(mensal);
        const progresso = (mensal - campo.min) / (campo.max - campo.min) * 100;
        campo.style.setProperty('--progresso', progresso + '%');

        document.querySelectorAll('.regime').forEach(item => {
            const valor = valores[item.dataset.regime];
            item.classList.toggle('indisponivel', valor === null);
            item.classList.toggle('melhor', valor === menor);
            item.querySelector('.regime-valor').textContent = valor === null ? 'Acima do limite' : moeda.format(valor);
            item.style.setProperty('--largura', valor === null ? '0%' : (valor / maior) * 100 + '%');
        });

        economia.textContent = moeda.format((maior - menor) * 12);
    }

    campo.addEventListener('input', atualizar);
    simulador.addEventListener('change', atualizar);
    simulador.addEventListener('submit', evento => evento.preventDefault());
    atualizar();
}


// ---------- Planos: mensal ou anual ----------
const cobranca = document.querySelector('#cobranca-anual');

if (cobranca) {
    const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

    function atualizarPlanos() {
        const anual = cobranca.checked;

        document.querySelectorAll('.plano').forEach(plano => {
            const preco = plano.querySelector('[data-mensal]');
            const valor = Number(anual ? preco.dataset.anual : preco.dataset.mensal);

            preco.textContent = valor;
            plano.querySelector('.plano-nota').textContent = anual
                ? 'cobrado anualmente: ' + reais.format(valor * 12)
                : 'cobrado mensalmente';
        });
    }

    cobranca.addEventListener('change', atualizarPlanos);
    atualizarPlanos();
}


// ---------- Contato: plano escolhido, máscara e WhatsApp ----------
const contatoForm = document.querySelector('#contato-form');

if (contatoForm) {
    const campoPlano = contatoForm.querySelector('#plano');
    const campoTelefone = contatoForm.querySelector('#telefone');

    // Botões "Escolher ..." dos planos já marcam o plano no formulário
    document.querySelectorAll('[data-plano]').forEach(botao => {
        botao.addEventListener('click', () => {
            campoPlano.value = botao.dataset.plano;
        });
    });

    // Máscara: (11) 91234-5678
    campoTelefone.addEventListener('input', () => {
        const numeros = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
        let texto = numeros;

        if (numeros.length > 2) {
            texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2);
        }
        if (numeros.length > 7) {
            texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2, 7) + '-' + numeros.slice(7);
        }

        campoTelefone.value = texto;
    });

    // O navegador só deixa chegar aqui se todos os campos obrigatórios estiverem certos
    contatoForm.addEventListener('submit', evento => {
        evento.preventDefault();

        const dados = new FormData(contatoForm);
        const linhas = [
            'Olá! Vim pelo site da Lastro.',
            '',
            '*Nome:* ' + dados.get('nome').trim(),
            '*WhatsApp:* ' + dados.get('telefone'),
            '*Situação:* ' + dados.get('situacao'),
            '*Plano:* ' + dados.get('plano')
        ];

        const mensagem = dados.get('mensagem').trim();
        if (mensagem) {
            linhas.push('*Mensagem:* ' + mensagem);
        }

        const link = 'https://wa.me/5511999999999?text=' + encodeURIComponent(linhas.join('\n'));
        window.open(link, '_blank', 'noopener');
    });
}


// ---------- Menu do celular ----------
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
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => alternarMenu(false));
    });

    // Fecha com a tecla Esc e devolve o foco ao botão
    document.addEventListener('keydown', evento => {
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

// ---------- Topo ganha sombra ao rolar ----------
const topo = document.querySelector('.topo');

if (topo) {
    const atualizarTopo = () => topo.classList.toggle('rolado', window.scrollY > 20);
    window.addEventListener('scroll', atualizarTopo, { passive: true });
    atualizarTopo();
}

// ---------- Blocos aparecem ao entrar na tela ----------
const blocos = document.querySelectorAll(
    '.secao-topo, .perfis, .servicos-imagem, .servicos-lista, .simulador, .etapa, .plano, .sobre-foto, .sobre-texto, .depoimento, .perguntas, .contato-texto, .contato-form, .rodape-conteudo'
);

if (!menosMovimento && 'IntersectionObserver' in window) {
    blocos.forEach(bloco => {
        bloco.classList.add('revelar');

        // Etapas, planos e depoimentos aparecem um depois do outro
        if (bloco.matches('.etapa, .plano, .depoimento')) {
            const posicao = [...bloco.parentElement.children].indexOf(bloco);
            bloco.style.transitionDelay = `${posicao * 0.12}s`;
        }
    });

    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    blocos.forEach(bloco => observador.observe(bloco));
}

// ---------- Números contam do zero quando aparecem ----------
const numeros = document.querySelector('.numeros');

if (numeros && !menosMovimento && 'IntersectionObserver' in window) {
    function contar(elemento) {
        const original = elemento.textContent;
        const encontrado = original.match(/[\d.,]+/);
        if (!encontrado) return;

        const alvo = parseFloat(encontrado[0].replace(',', '.'));
        const casas = (encontrado[0].split(',')[1] || '').length;
        const inicio = performance.now();
        const duracao = 1400;

        function passo(agora) {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            const suave = 1 - Math.pow(1 - progresso, 3);
            const valor = (alvo * suave).toFixed(casas).replace('.', ',');
            elemento.textContent = original.replace(encontrado[0], valor);

            if (progresso < 1) {
                requestAnimationFrame(passo);
            } else {
                elemento.textContent = original;
            }
        }

        requestAnimationFrame(passo);
    }

    const observadorNumeros = new IntersectionObserver(entradas => {
        if (entradas[0].isIntersecting) {
            numeros.querySelectorAll('dd').forEach(contar);
            observadorNumeros.disconnect();
        }
    }, { threshold: 0.5 });

    observadorNumeros.observe(numeros);
}
