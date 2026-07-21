// Localiza o formulario pelo ID definido no HTML
const formulario = document.getElementById("formulario-contato");

// Adiciona uma acao quando o formulario for enviado
formulario.addEventListener("submit", function (evento) {

    // Evita que a pagina seja atualizada automaticamente
    evento.preventDefault();

    // Pega os valores digitados nos campos
    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;

    // Numero que recebera as mensagens
    // 55 representa o codigo do Brasil
    // 81 representa o DDD
    const numeroWhatsApp = "5581984427061";

    // Monta a mensagem que aparecera no WhatsApp
    const mensagem =
        "Olá, Ragner! Meu nome é " + nome + ".\n\n" +
        "Tenho interesse em comprar a Apostila para o Concurso Público de Campina Grande.\n\n" +
        "Meu telefone: " + telefone + "\n" +
        "Meu e-mail: " + email + "\n\n" +
        "Gostaria de receber as informações para efetuar a compra.";

    // Converte a mensagem para um formato aceito pelo link
    const mensagemFormatada = encodeURIComponent(mensagem);

    // Monta o endereco completo do WhatsApp
    const linkWhatsApp =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        mensagemFormatada;

    // Abre o WhatsApp em uma nova aba
    window.open(linkWhatsApp, "_blank");

});




















































































































































































 