/* =========================================================
   GLOWSKIN — MENU MOBILE, CABEÇALHO E ANIMAÇÕES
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

    // ---------- Linha sob o cabeçalho ao rolar ----------
    const marcarRolagem = () => topo.classList.toggle('rolou', window.scrollY > 10);
    window.addEventListener('scroll', marcarRolagem, { passive: true });
    marcarRolagem();

    // ---------- Elementos aparecem ao rolar ----------
    const alvos = document.querySelectorAll(
        '.secao-topo, .beneficio, .ingredientes-foto, .ingredientes-lista li, .passos li, .depoimento, .kit, .faq details'
    );

    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 });

        alvos.forEach((el) => {
            el.classList.add('revelar');
            observador.observe(el);
        });
    }
});
