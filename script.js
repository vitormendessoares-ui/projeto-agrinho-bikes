// Aguarda todo o documento HTML ser carregado antes de executar o código
document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================================================
       1. SAUDAÇÃO DINÂMICA (DEPENDENDO DO HORÁRIO)
       ========================================================================== */
    const divSaudacao = document.getElementById("saudacao");
    const horaAtual = new Date().getHours();
    let textoSaudacao = "";

    if (horaAtual >= 5 && horaAtual < 12) {
        textoSaudacao = "🚴‍♂️ Bom dia! Que tal começar o dia pedalando? Bem-vindo ao PedalaParaná!";
    } else if (horaAtual >= 12 && horaAtual < 18) {
        textoSaudacao = "☀️ Boa tarde! Aproveite o dia para planejar sua próxima rota de bike!";
    } else {
        textoSaudacao = "🌙 Boa noite! Não se esqueça das luzes de sinalização ao pedalar no escuro!";
    }

    // Insere o texto na página se a div existir
    if (divSaudacao) {
        divSaudacao.textContent = textoSaudacao;
    }

    /* ==========================================================================
       2. ROLAGEM SUAVE DOS LINKS DO MENU
       ========================================================================== */
    const linksMenu = document.querySelectorAll("header nav ul li a");

    linksMenu.forEach(link => {
        link.addEventListener("click", function (evento) {
            evento.preventDefault(); // Impede o salto brusco padrão do HTML
            
            const idDestino = this.getAttribute("href");
            const secaoDestino = document.querySelector(idDestino);

            if (secaoDestino) {
                // Faz a tela deslizar suavemente até a seção, descontando a altura do menu fixo
                const topoMenu = document.querySelector("header").offsetHeight;
                const posicaoDestino = secaoDestino.offsetTop - topoMenu;

                window.scrollTo({
                    top: posicaoDestino,
                    behavior: "smooth"
                });
            }
        });
    });

    /* ==========================================================================
       3. VALIDAÇÃO E INTERAÇÃO DO FORMULÁRIO DE CONTATO
       ========================================================================== */
    const formulario = document.querySelector("form");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault(); // Impede a página de recarregar e sumir com os dados

            // Captura os valores digitados pelo usuário
            const nome = document.getElementById("nome").value;
            const email = document.getElementById("email").value;
            const cidade = document.getElementById("cidade").value || "sua cidade";

            // Cria uma resposta visual estilosa na tela
            const secaoContato = document.getElementById("contato");
            
            // Substitui o formulário por uma mensagem de sucesso bem trabalhada
            secaoContato.innerHTML = `
                <div style="text-align: center; padding: 20px; background-color: #d4edda; color: #155724; border-radius: 10px; border: 2px solid #c3e6cb;">
                    <h2>🏁 Inscrição Confirmada com Sucesso!</h2>
                    <p style="font-size: 18px; margin-top: 15px;">
                        Obrigado por se juntar ao movimento, <strong>${nome}</strong>!
                    </p>
                    <p>Enviamos um guia completo de cicloturismo para o e-mail: <em>${email}</em>.</p>
                    <p>Prepare a sua bike e nos vemos nas estradas de <strong>${cidade}</strong>!</p>
                    <button id="btnVoltar" style="margin-top: 20px; background-color: #e67e22; color: white; padding: 10px 20px; border: none; border-radius: 25px; cursor: pointer; font-weight: bold;">Fazer nova inscrição</button>
                </div>
            `;

            // Adiciona funcionalidade para recarregar a página caso queira testar de novo
            document.getElementById("btnVoltar").addEventListener("click", function() {
                location.reload();
            });
        });
    }
});