// ===== Agendar coleta =====

// O calendário não deixa escolher um dia que já passou
const campoData = document.querySelector('#data');

if (campoData) {
    const hoje = new Date();
    // Ajusta para o fuso de Brasília antes de converter
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    campoData.min = hoje.toISOString().slice(0, 10);
}

// Monta a mensagem e abre o WhatsApp
const formulario = document.querySelector('#formulario');

if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const dados = new FormData(formulario);

        // A data vem como "2026-12-20"; aqui ela vira "20/12/2026"
        const [ano, mes, dia] = dados.get('data').split('-');

        let texto = 'Olá! Quero agendar uma coleta.\n\n';
        texto += `*Nome:* ${dados.get('nome').trim()}\n`;
        texto += `*WhatsApp:* ${dados.get('telefone').trim()}\n`;
        texto += `*Endereço:* ${dados.get('endereco').trim()}\n`;
        texto += `*Serviço:* ${dados.get('servico')}\n`;
        texto += `*Dia:* ${dia}/${mes}/${ano}\n`;
        texto += `*Período:* ${dados.get('periodo')}`;

        // Número de exemplo das demos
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

    // Fecha o menu ao escolher um link
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            menuBotao.setAttribute('aria-expanded', 'false');
            menuBotao.setAttribute('aria-label', 'Abrir menu');
        });
    });
}
