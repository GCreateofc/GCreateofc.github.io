/* =========================================================
   SAC SERVICE — MENU MOBILE, FORMULÁRIO E ANIMAÇÕES
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // ---------- Menu mobile ----------
    const menu = document.getElementById('menu');
    const botao = document.querySelector('.menu-botao');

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

    // ---------- Formulário de orçamento → WhatsApp ----------
    const form = document.getElementById('form-orcamento');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const dados = new FormData(form);
            const linhas = [
                'Olá! Gostaria de um orçamento de segurança.',
                `Nome: ${dados.get('nome')}`,
                `Telefone: ${dados.get('telefone')}`,
                `Serviço: ${dados.get('servico')}`,
            ];

            if (dados.get('empresa')) linhas.push(`Empresa/condomínio: ${dados.get('empresa')}`);
            if (dados.get('mensagem')) linhas.push(`Mensagem: ${dados.get('mensagem')}`);

            const url = 'https://wa.me/5511999999999?text=' + encodeURIComponent(linhas.join('\n'));
            window.open(url, '_blank', 'noopener');
        });
    }

    // ---------- Elementos aparecem ao rolar ----------
    const alvos = document.querySelectorAll('.secao-topo, .card, .etapa, .segmento, .dividido > *, .mvv article, .canal, .formulario, .faq details');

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
