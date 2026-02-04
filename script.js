// Inicializa o EmailJS com sua chave pública
emailjs.init('8krzqTSXTybkv3i2O');

// Seleciona o formulário
const form = document.getElementById('formInscricao');

form.addEventListener('submit', function(event) { //OUVE O CLICK NO BOTÃO
  event.preventDefault(); //EVITA QUE O SITE RECARREGUE

  const nome = form.querySelector('input[type="text"]').value; //SELECIONA O TEXTO E PEGA
  const email = form.querySelector('input[type="email"]').value; //SELECIONA O EMAIL E PEGA

  // Parâmetros esperados pelo template
  const parametros = {
    from_name: nome,
    from_email: email
  };

  emailjs.send('service_ogjib17', 'template_vu64e9t', parametros)
    .then(() => {
      alert(`✅ ${nome}, sua inscrição foi enviada com sucesso!`);
      form.reset();
    })
    .catch((error) => {
      console.error('Erro:', error);
      alert('⚠️ Ocorreu um erro ao enviar. Tente novamente mais tarde.');
    });
});

// Quando o botão com id 'chat-toggle' é clicado...
document.getElementById('chat-toggle').addEventListener('click', function () {
  const chat = document.getElementById('chatbot'); // Seleciona o chat pelo id
  chat.classList.toggle('hidden'); // Alterna a classe 'hidden' (mostra/esconde o chat)
});

// --- Enviar mensagem ---
document.getElementById('chat-form').addEventListener('submit', function (e) {
  e.preventDefault(); // Impede o recarregamento da página ao enviar o formulário
  const input = document.getElementById('chat-input'); // Pega o campo de texto
  const message = input.value.trim(); // Remove espaços extras do início/fim
  if (message) { // Se a mensagem não estiver vazia...
    addMessage('user', message);  // Adiciona a mensagem do usuário no chat
    respondToUser(message);       // Gera uma resposta do bot
    input.value = '';             // Limpa o campo de entrada
  }
});

// --- Função para adicionar mensagens no chat ---
function addMessage(sender, text) {
  const chatBody = document.getElementById('chat-body'); // Área onde ficam as mensagens
  const msg = document.createElement('div');             // Cria um novo elemento <div>
  msg.className = `chat-message ${sender}`;              // Define a classe (user ou bot)
  msg.textContent = text;                                // Coloca o texto da mensagem
  chatBody.appendChild(msg);                             // Adiciona a mensagem ao chat
  chatBody.scrollTop = chatBody.scrollHeight;            // Faz o chat rolar até o fim automaticamente
}

// --- Função de resposta automática do bot ---
function respondToUser(message) {
  const msg = message.toLowerCase(); // Converte tudo pra minúsculas (facilita comparação)
  let response = "";

  // Banco de respostas pré-definidas
  const respostas = {
    saudacao: [
      "Oi! 😊 Como posso te ajudar hoje?",
      "Olá! 👋 Quer saber mais sobre o site ou sobre os jogos?",
      "E aí! Pronto pra aprender algo novo em JavaScript?"
    ],
    criador: [
      "O site foi feito por um estudante apaixonado por jogos e programação 🎮.",
      "Quem criou o site adora ensinar desenvolvimento de jogos com JavaScript!",
      "Esse projeto é parte de um aprendizado sobre p5.js e design interativo!"
    ],
    site: [
      "Este site mostra jogos feitos em JavaScript e p5.js.",
      "Aqui você encontra dicas, projetos e inspirações para criar seus próprios jogos!",
      "É um espaço pra aprender, explorar e se divertir programando 😄."
    ],
    inscricao: [
      "A inscrição está lá no final da página, na seção 'Inscreva-se'.",
      "Quer se inscrever? Role até o final e preencha o formulário!",
      "Basta colocar seu nome e e-mail na seção de inscrição 📩."
    ],
    p5: [
      "O p5.js é uma biblioteca que facilita a criação de arte e jogos com JavaScript!",
      "Com o p5.js, você pode desenhar, animar e até detectar interações com o mouse e teclado.",
      "Ele é ótimo pra iniciantes que querem ver código ganhando vida ✨."
    ],
    elogio: [
      "Obrigado! 😄 fico feliz que esteja gostando!",
      "Valeu! Seu apoio motiva o criador a continuar desenvolvendo 💪",
      "Obrigado por dizer isso! Adoro conversar sobre programação."
    ]
  };

  // --- Lógica para detectar o tipo de mensagem do usuário ---
  if (msg.match(/\b(oi|olá|ola|eae|fala)\b/)) {
    response = respostas.saudacao[Math.floor(Math.random() * respostas.saudacao.length)];
  } else if (msg.includes("criador") || msg.includes("quem fez")) {
    response = respostas.criador[Math.floor(Math.random() * respostas.criador.length)];
  } else if (msg.includes("site") || msg.includes("projeto")) {
    response = respostas.site[Math.floor(Math.random() * respostas.site.length)];
  } else if (msg.includes("inscrição") || msg.includes("curso")) {
    response = respostas.inscricao[Math.floor(Math.random() * respostas.inscricao.length)];
  } else if (msg.includes("p5") || msg.includes("p5.js")) {
    response = respostas.p5[Math.floor(Math.random() * respostas.p5.length)];
  } else if (msg.includes("obrigado") || msg.includes("legal") || msg.includes("bom")) {
    response = respostas.elogio[Math.floor(Math.random() * respostas.elogio.length)];
  } else {
    // Resposta padrão quando o bot não entende a mensagem
    response = "Hmm... não tenho certeza, mas posso te contar sobre o site, o criador ou o p5.js!";
  }

  // Adiciona a resposta do bot com um pequeno atraso (600ms)
  setTimeout(() => addMessage('bot', response), 600);
}


