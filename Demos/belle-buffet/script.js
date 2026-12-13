/* =========================================================
   BELLE BUFFET — MENU, CABEÇALHO, FORMULÁRIO E ANIMAÇÕES
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    const topo = document.querySelector('.topo');
    const menu = document.getElementById('menu');
    const botao = document.querySelector('.menu-botao');

    // ---------- Menu mobile ----------
    function fecharMenu() {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-label', 'Abrir menu');
    }

    botao.addEventListener('click', () => {
        const abrir = !menu.classList.contains('aberto');

        menu.classList.toggle('aberto', abrir);
        botao.setAttribute('aria-expanded', String(abrir));
        botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    });

    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fecharMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 920) fecharMenu();
    });

    // ---------- Cabeçalho fica escuro ao rolar ----------
    const marcarRolagem = () => topo.classList.toggle('rolou', window.scrollY > 40);
    window.addEventListener('scroll', marcarRolagem, { passive: true });
    marcarRolagem();

    // ---------- Botões dos pacotes preenchem o formulário ----------
    const campoPacote = document.getElementById('pacote');

    document.querySelectorAll('[data-pacote]').forEach((link) => {
        link.addEventListener('click', () => {
            if (campoPacote) campoPacote.value = link.dataset.pacote;
        });
    });

    // ---------- Formulário → WhatsApp ----------
    const form = document.getElementById('form-orcamento');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const dados = new FormData(form);
            const linhas = [
                'Olá! Gostaria de um orçamento para o meu evento.',
                `Nome: ${dados.get('nome')}`,
                `Tipo de evento: ${dados.get('tipo')}`,
                `Pacote: ${dados.get('pacote')}`,
            ];

            if (dados.get('data')) {
                const [ano, mes, dia] = dados.get('data').split('-');
                linhas.push(`Data prevista: ${dia}/${mes}/${ano}`);
            }

            if (dados.get('convidados')) linhas.push(`Convidados: ${dados.get('convidados')}`);

            const url = 'https://wa.me/5511999999999?text=' + encodeURIComponent(linhas.join('\n'));
            window.open(url, '_blank', 'noopener');
        });
    }

    // ---------- Elementos aparecem ao rolar ----------
    const alvos = document.querySelectorAll(
        '.secao-topo, .sobre-foto, .sobre-texto, .evento, .destaque-texto, .cardapio-coluna, .pacote, .depoimento, .contato-texto, .formulario'
    );

    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });

        alvos.forEach((el) => {
            el.classList.add('revelar');
            observador.observe(el);
        });
    }
});
