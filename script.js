
/* ========================================
   LOADING
======================================== */

// Esconde assim que o HTML estiver pronto, sem esperar imagens.
function esconderLoading() {
    const loading = document.getElementById('loading');

    if (loading) {
        loading.classList.add('escondido');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', esconderLoading);
} else {
    esconderLoading();
}


/* ========================================
   ANIMAÇÕES DE ELEMENTOS
======================================== */

const elementos = document.querySelectorAll(
    '.card, #hero h2, #hero p, #hero .btn, #sobre p, #contato p'
);

if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach((elemento) => {
        observador.observe(elemento);
    });
}


/* ========================================
   MODAL DE ORÇAMENTO
======================================== */

const modal = document.getElementById('modal');

const abrirModal = document.getElementById('abrir-modal');
const abrirModalCta = document.getElementById('abrir-modal-cta');

const fecharModal = document.getElementById('modal-fechar');

const botoesServico = document.querySelectorAll('.modal-btn');

const botoesAbrirModal = [abrirModal, abrirModalCta].filter(Boolean);

// Abrir modal
botoesAbrirModal.forEach((botao) => {
    botao.addEventListener('click', (e) => {
        e.preventDefault();

        if (modal) {
            modal.classList.add('ativo');
        }
    });
});

// Fechar pelo botão
if (fecharModal && modal) {
    fecharModal.addEventListener('click', () => {
        modal.classList.remove('ativo');
    });
}

// Fechar clicando fora
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('ativo');
        }
    });
}

// Redirecionamento dos serviços para o WhatsApp
botoesServico.forEach((botao) => {
    botao.addEventListener('click', () => {
        const servico = botao.dataset.servico;

        const mensagem = encodeURIComponent(
            `Olá! Tenho interesse em um ${servico}. Gostaria de solicitar um orçamento.`
        );

        const urlWhatsapp = `https://wa.me/5511947705159?text=${mensagem}`;

        window.open(urlWhatsapp, '_blank');

        if (modal) {
            modal.classList.remove('ativo');
        }
    });
});


/* ========================================
   MENU DE NAVEGAÇÃO
======================================== */

const links = document.querySelectorAll('nav ul li a');

const paginaAtual = window.location.pathname.split('/').pop();

links.forEach((link) => {
    const href = link.getAttribute('href');

    if (
        href === paginaAtual ||
        (paginaAtual === '' && href === 'index.html')
    ) {
        link.classList.add('ativo');
    }
});


/* ========================================
   MENU MOBILE (HAMBÚRGUER)
======================================== */

const cabecalho = document.querySelector('header');
const botaoMenu = document.querySelector('.menu-toggle');

if (cabecalho && botaoMenu) {
    const definirMenu = (aberto) => {
        cabecalho.classList.toggle('menu-aberto', aberto);
        botaoMenu.setAttribute('aria-expanded', String(aberto));
        botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    };

    botaoMenu.addEventListener('click', () => {
        definirMenu(!cabecalho.classList.contains('menu-aberto'));
    });

    links.forEach((link) => {
        link.addEventListener('click', () => definirMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cabecalho.classList.contains('menu-aberto')) {
            definirMenu(false);
            botaoMenu.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            definirMenu(false);
        }
    });
}


/* ========================================
   FAQ
======================================== */

const perguntas = document.querySelectorAll('.faq-pergunta');

perguntas.forEach((pergunta) => {
    pergunta.addEventListener('click', () => {
        const item = pergunta.parentElement;

        item.classList.toggle('aberto');
    });
});


/* ========================================
   AVATAR - FALAS
======================================== */

const pagina = window.location.pathname;

let mensagens = [];

if (pagina.includes('sobre')) {
    mensagens = [
        'Conheça a história da GC Create.',
        'Transformamos ideias em experiências digitais.',
        'Nosso foco é criar sites modernos e profissionais.'
    ];
} else if (pagina.includes('servicos')) {
    mensagens = [
        'Conheça nossos serviços.',
        'Criamos sites institucionais, portfólios e landing pages.',
        'Soluções sob medida para o seu negócio.'
    ];
} else if (pagina.includes('portfolio')) {
    mensagens = [
        'Confira alguns dos nossos projetos.',
        'Cada site é desenvolvido com atenção aos detalhes.',
        'Seu projeto pode ser o próximo destaque aqui.'
    ];
} else if (pagina.includes('contato')) {
    mensagens = [
        'Vamos conversar sobre seu projeto?',
        'Solicite um orçamento sem compromisso.',
        'Estamos prontos para transformar sua ideia em realidade.'
    ];
} else {
    mensagens = [
        'Olá! Eu sou o GC da GC Create 👋',
        'Criamos sites modernos e profissionais.',
        'Seu projeto merece uma presença digital forte.',
        'Solicite um orçamento sem compromisso 🚀'
    ];
}

const speech = document.getElementById('speech');

let mensagemAtual = 0;
let letraAtual = 0;

function escreverTexto() {
    if (!speech || mensagens.length === 0) return;

    speech.textContent = '';

    const texto = mensagens[mensagemAtual];

    const intervalo = setInterval(() => {
        speech.textContent += texto.charAt(letraAtual);

        letraAtual++;

        if (letraAtual >= texto.length) {
            clearInterval(intervalo);

            setTimeout(() => {
                letraAtual = 0;
                mensagemAtual = (mensagemAtual + 1) % mensagens.length;

                escreverTexto();
            }, 3000);
        }
    }, 50);
}

escreverTexto();

// O avatar só aparece no topo da página. Ao rolar, ele some para
// não ficar por cima dos cards e textos; volta quando o visitante sobe.
const avatarTopo = document.querySelector('.avatar-box');

if (avatarTopo) {
    let cobreConteudo = false;

    // Confere se, com a página no topo, o avatar ou o balão ficariam
    // por cima de algum card, texto ou imagem. Se sim, ele não aparece.
    const conferirEspaco = () => {
        const partes = [avatarTopo, ...avatarTopo.querySelectorAll('*')]
            .map((el) => el.getBoundingClientRect())
            .filter((r) => r.width > 0);

        const alvos = document.querySelectorAll(
            'main h1, main h2, main h3, main p, main img, main a, main button, main li, main [class*="card-"], main [class^="card"], .sobre-fatos'
        );

        cobreConteudo = [...alvos].some((el) => {
            const r = el.getBoundingClientRect();
            const topo = r.top + window.scrollY;
            const base = r.bottom + window.scrollY;

            return r.width > 0 && partes.some((p) =>
                p.left < r.right && p.right > r.left && p.top < base && p.bottom > topo
            );
        });

        conferirRolagem();
    };

    const conferirRolagem = () => {
        avatarTopo.classList.toggle('fora-do-topo', cobreConteudo || window.scrollY > 120);
    };

    window.addEventListener('scroll', conferirRolagem, { passive: true });
    window.addEventListener('resize', conferirEspaco);
    window.addEventListener('load', conferirEspaco);
    conferirEspaco();
}

// Esconde o avatar quando o rodapé entra na tela
const avatarBox = document.querySelector('.avatar-box');
const rodape = document.querySelector('footer');

if (avatarBox && rodape && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entrada]) => {
        avatarBox.classList.toggle('sobre-rodape', entrada.isIntersecting);
    }).observe(rodape);
}


/* ========================================
   FORMULÁRIO DE ORÇAMENTO
   (pop-up da home e página Contato)
======================================== */

const formulariosGC = document.querySelectorAll('.form-gc');

formulariosGC.forEach((form) => {
    const campoTelefone = form.querySelector('input[type="tel"]');
    const campoLogo = form.querySelector('input[type="file"]');
    const aviso = form.querySelector('.form-gc-aviso');

    // Máscara: (11) 91234-5678
    if (campoTelefone) {
        campoTelefone.addEventListener('input', () => {
            const numeros = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
            let texto = numeros;

            if (numeros.length > 2) {
                texto = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
            }
            if (numeros.length > 7) {
                texto = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
            }

            campoTelefone.value = texto;
        });
    }

    // Logomarca: mostra o nome e uma prévia do arquivo escolhido
    if (campoLogo) {
        const caixa = campoLogo.closest('.campo-logo');
        const nomeArquivo = caixa.querySelector('.campo-logo-texto strong');
        const previa = caixa.querySelector('.campo-logo-previa');

        campoLogo.addEventListener('change', () => {
            const arquivo = campoLogo.files[0];

            if (previa.dataset.url) {
                URL.revokeObjectURL(previa.dataset.url);
                delete previa.dataset.url;
            }

            caixa.classList.toggle('com-arquivo', Boolean(arquivo));
            nomeArquivo.textContent = arquivo ? arquivo.name : 'Escolher arquivo';

            if (arquivo && arquivo.type.startsWith('image/')) {
                previa.dataset.url = URL.createObjectURL(arquivo);
                previa.src = previa.dataset.url;
                previa.hidden = false;
            } else {
                previa.hidden = true;
            }
        });
    }

    // O navegador só deixa chegar aqui se os campos obrigatórios estiverem certos
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const dados = new FormData(form);
        const arquivo = campoLogo ? campoLogo.files[0] : null;

        const linhas = [
            'Olá, GC Create! Quero um orçamento.',
            '',
            `*Nome:* ${dados.get('nome').trim()}`,
            `*WhatsApp:* ${dados.get('whatsapp')}`,
            `*Tipo de site:* ${dados.get('tipo')}`,
            `*Ramo do negócio:* ${dados.get('ramo').trim()}`
        ];

        const mensagem = dados.get('mensagem').trim();
        if (mensagem) {
            linhas.push(`*Mensagem:* ${mensagem}`);
        }

        linhas.push(arquivo
            ? `*Logomarca:* vou enviar o arquivo "${arquivo.name}" aqui na conversa`
            : '*Logomarca:* não anexada');

        const urlWhatsapp = `https://wa.me/5511947705159?text=${encodeURIComponent(linhas.join('\n'))}`;
        window.open(urlWhatsapp, '_blank', 'noopener');

        // O WhatsApp pelo link não recebe arquivos, então lembramos a pessoa de anexar
        if (aviso) {
            aviso.textContent = arquivo
                ? `Pronto! Agora anexe a logomarca "${arquivo.name}" na conversa do WhatsApp que abriu.`
                : 'Pronto! Sua mensagem foi aberta no WhatsApp.';
            aviso.classList.add('enviado');
        }
    });
});


/* ========================================
   FILTROS DO PORTFÓLIO
======================================== */

const botoesFiltro = document.querySelectorAll('.filtro-btn');
const projetos = document.querySelectorAll('.projeto-card');
const botaoVerMais = document.querySelector('.ver-mais');

// No filtro "Todos", mostra só os primeiros projetos até a pessoa pedir mais
const LIMITE_PROJETOS = 9;
let filtroAtual = 'todos';
let mostrarTodos = false;

function aplicarFiltro() {
    let visiveis = 0;

    projetos.forEach((projeto) => {
        const daCategoria = filtroAtual === 'todos' || projeto.dataset.categoria === filtroAtual;
        const dentroDoLimite = filtroAtual !== 'todos' || mostrarTodos || visiveis < LIMITE_PROJETOS;
        const mostrar = daCategoria && dentroDoLimite;

        projeto.style.display = mostrar ? 'block' : 'none';
        if (mostrar) visiveis++;
    });

    if (botaoVerMais) {
        botaoVerMais.hidden = filtroAtual !== 'todos' || mostrarTodos || projetos.length <= LIMITE_PROJETOS;
    }
}

if (botoesFiltro.length) {
    botoesFiltro.forEach((botao) => {
        botao.addEventListener('click', () => {
            botoesFiltro.forEach((btn) => btn.classList.remove('ativo'));
            botao.classList.add('ativo');

            filtroAtual = botao.dataset.filtro;
            aplicarFiltro();
        });
    });

    if (botaoVerMais) {
        botaoVerMais.addEventListener('click', () => {
            mostrarTodos = true;
            aplicarFiltro();

            // Leva o foco ao primeiro projeto que acabou de aparecer
            const primeiroNovo = projetos[LIMITE_PROJETOS];
            if (primeiroNovo) primeiroNovo.querySelector('a').focus({ preventScroll: true });
        });
    }

    aplicarFiltro();
}


/* ========================================
   ANIMAÇÃO DO PROCESSO
======================================== */

const processoContainer = document.querySelector('.processo-container');

if (processoContainer && 'IntersectionObserver' in window) {
    const observadorProcesso = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                processoContainer.classList.add('ativo');

                observadorProcesso.unobserve(processoContainer);
            }
        });
    }, {
        threshold: 0.25
    });

    observadorProcesso.observe(processoContainer);
}

// Ano automático no rodapé
const anoAtual = document.getElementById('ano-atual');

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}


/* ========================================
   QUESTIONÁRIO DE RECOMENDAÇÃO DE SERVIÇOS
======================================== */

const etapasQuestionario = document.querySelectorAll("#form-questionario .pergunta");

const formQuestionario = document.getElementById("form-questionario");

const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");
const btnRefazer = document.getElementById("btn-refazer");

const progressoTexto = document.getElementById("progresso-texto");
const progressoPorcentagem = document.getElementById("progresso-porcentagem");
const progressoBarra = document.getElementById("progresso-barra");

const resultadoContainer = document.getElementById("resultado-questionario");
const resultadoTitulo = document.getElementById("resultado-titulo");
const resultadoDescricao = document.getElementById("resultado-descricao");
const resultadoWhatsapp = document.getElementById("resultado-whatsapp");

const progressoContainer = document.querySelector(".questionario-progresso");
const acoesQuestionario = document.querySelector(".questionario-acoes");

if (
    formQuestionario &&
    etapasQuestionario.length &&
    btnAvancar &&
    btnVoltar &&
    btnRefazer &&
    resultadoContainer
) {

    let perguntaAtual = 0;

    const totalPerguntas = etapasQuestionario.length;

    const nomesGrupos = [
        "objetivo",
        "perfil",
        "conteudo",
        "prioridade"
    ];

    function atualizarQuestionario() {

        etapasQuestionario.forEach((etapa, index) => {

            etapa.classList.toggle("ativa", index === perguntaAtual);

        });

        const porcentagem = ((perguntaAtual + 1) / totalPerguntas) * 100;

        progressoTexto.textContent =
            `Pergunta ${perguntaAtual + 1} de ${totalPerguntas}`;

        progressoPorcentagem.textContent = `${porcentagem}%`;

        progressoBarra.style.width = `${porcentagem}%`;

        btnVoltar.disabled = perguntaAtual === 0;

        btnAvancar.innerHTML = perguntaAtual === totalPerguntas - 1
            ? 'Ver recomendação <i class="fa-solid fa-check"></i>'
            : 'Próxima pergunta <i class="fa-solid fa-arrow-right"></i>';
    }

    function obterRespostas() {

        const respostas = {};

        for (const nome of nomesGrupos) {

            const selecionada = formQuestionario.querySelector(
                `input[name="${nome}"]:checked`
            );

            if (!selecionada) {
                return null;
            }

            respostas[nome] = selecionada.value;
        }

        return respostas;
    }

    function recomendarServico(respostas) {

        const pontos = {
            landing: 0,
            institucional: 0,
            portfolio: 0
        };

        // Objetivo
        if (respostas.objetivo === "empresa") pontos.institucional += 2;
        if (respostas.objetivo === "produto") pontos.landing += 3;
        if (respostas.objetivo === "trabalhos") pontos.portfolio += 3;

        // Perfil
        if (respostas.perfil === "empresa") pontos.institucional += 2;
        if (respostas.perfil === "profissional") pontos.portfolio += 2;
        if (respostas.perfil === "produto") pontos.landing += 2;

        // Conteúdo
        if (respostas.conteudo === "empresa") pontos.institucional += 3;
        if (respostas.conteudo === "produto") pontos.landing += 3;
        if (respostas.conteudo === "trabalhos") pontos.portfolio += 3;

        // Prioridade
        if (respostas.prioridade === "contatos") pontos.landing += 2;
        if (respostas.prioridade === "credibilidade") pontos.institucional += 2;
        if (respostas.prioridade === "exposicao") pontos.portfolio += 2;

        const maiorPontuacao = Math.max(
            pontos.landing,
            pontos.institucional,
            pontos.portfolio
        );

        // Critério de desempate
        let servico;

        if (pontos.landing === maiorPontuacao) {
            servico = "landing";
        } else if (pontos.institucional === maiorPontuacao) {
            servico = "institucional";
        } else {
            servico = "portfolio";
        }

        const recomendacoes = {

            landing: {
                titulo: "Landing Page",
                descricao: "Pelas suas respostas, uma Landing Page pode ser a melhor escolha para seu projeto. Ela permite destacar um produto ou serviço específico, apresentar seus benefícios e incentivar visitantes a entrar em contato ou solicitar um orçamento."
            },

            institucional: {
                titulo: "Site Institucional",
                descricao: "Pelas suas respostas, recomendamos um Site Institucional. Ele permite apresentar sua empresa, seus serviços, informações importantes e canais de contato, fortalecendo sua credibilidade no ambiente digital."
            },

            portfolio: {
                titulo: "Site para Portfólio",
                descricao: "Pelas suas respostas, um Site para Portfólio pode atender melhor às suas necessidades. Ele permite organizar e apresentar seus trabalhos, projetos e experiências de maneira profissional."
            }

        };

        return recomendacoes[servico];
    }

    function mostrarResultado() {

        const respostas = obterRespostas();

        if (!respostas) {
            alert("Selecione uma opção antes de continuar.");
            return;
        }

        const recomendacao = recomendarServico(respostas);

        resultadoTitulo.textContent = recomendacao.titulo;
        resultadoDescricao.textContent = recomendacao.descricao;

        const mensagem = `Olá! Respondi ao questionário da GC Create e recebi a recomendação de ${recomendacao.titulo}. Gostaria de saber mais sobre esse serviço.`;

        resultadoWhatsapp.href =
            `https://wa.me/5511947705159?text=${encodeURIComponent(mensagem)}`;

        formQuestionario.hidden = true;
        progressoContainer.hidden = true;

        resultadoContainer.hidden = false;
    }

    btnAvancar.addEventListener("click", () => {

        const grupoAtual = nomesGrupos[perguntaAtual];

        const selecionada = formQuestionario.querySelector(
            `input[name="${grupoAtual}"]:checked`
        );

        if (!selecionada) {
            alert("Selecione uma opção para continuar.");
            return;
        }

        if (perguntaAtual < totalPerguntas - 1) {

            perguntaAtual++;

            atualizarQuestionario();

        } else {

            mostrarResultado();

        }

    });

    btnVoltar.addEventListener("click", () => {

        if (perguntaAtual > 0) {

            perguntaAtual--;

            atualizarQuestionario();

        }

    });

    btnRefazer.addEventListener("click", () => {

        perguntaAtual = 0;

        formQuestionario.reset();

        resultadoContainer.hidden = true;
        formQuestionario.hidden = false;
        progressoContainer.hidden = false;

        atualizarQuestionario();

    });

    atualizarQuestionario();

}


// FAQ - abrir e fechar respostas

document.querySelectorAll(".faq-pergunta").forEach((botao) => {
    botao.addEventListener("click", () => {
        const respostaId = botao.getAttribute("aria-controls");
        const resposta = document.getElementById(respostaId);

        const estaAberto = botao.getAttribute("aria-expanded") === "true";

        botao.setAttribute("aria-expanded", String(!estaAberto));
        resposta.hidden = estaAberto;
    });
});
