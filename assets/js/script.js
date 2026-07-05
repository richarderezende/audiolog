document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. LÓGICA PARA AS BARRAS DE PROGRESSO
    // ==========================================
    const barras = document.querySelectorAll('.barra');

    barras.forEach(barra => {
        const nota = parseFloat(barra.value);

        barra.classList.remove('ruim', 'medio', 'bom');

        if (nota <= 30) {
            barra.classList.add('ruim');
        } else if (nota > 30 && nota < 70) {
            barra.classList.add('medio');
        } else {
            barra.classList.add('bom');
        }
    });

    // ==========================================
    // 2. LÓGICA PARA AS NOTAS DAS FAIXAS (TRACKLIST)
    // ==========================================
    const notasFaixas = document.querySelectorAll('.nota-track');
    
    notasFaixas.forEach(elementoNota => {
        const nota = parseFloat(elementoNota.textContent);

        elementoNota.classList.remove('ruim', 'medio', 'bom');

        if (nota <= 30) {
            elementoNota.classList.add('ruim');
        } else if (nota > 30 && nota < 70) {
            elementoNota.classList.add('medio');
        } else {
            elementoNota.classList.add('bom');
        }
    });

    // ==========================================
    // 3. LÓGICA PARA A BARRA DE BUSCA
    // ==========================================
    const entradaBusca = document.querySelector('.busca__entrada');
    const cards = document.querySelectorAll('.card');

    if (entradaBusca) {
        entradaBusca.addEventListener('input', (evento) => {
            const termoBusca = evento.target.value.toLowerCase().trim();

            cards.forEach(card => {
                const tituloCard = card.querySelector('.titulo-card').textContent.toLowerCase();
                const artistaCard = card.querySelector('.artista-card').textContent.toLowerCase();
                const notaCard = card.querySelector('.nota-card').textContent.toLowerCase();

                if (tituloCard.includes(termoBusca) || artistaCard.includes(termoBusca) || notaCard.includes(termoBusca)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

    // ==========================================
    // 4. LÓGICA PARA O FORMULÁRIO DE CONTATO
    // ==========================================
    const formContato = document.getElementById('form-contato');

    if (formContato) {
        formContato.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const assunto = document.getElementById('assunto');
            const mensagem = document.getElementById('mensagem');
            const msgSucesso = document.getElementById('msg-sucesso');
            const btnEnviar = document.querySelector('.btn-enviar');

            let formValido = true;

            function validarCampo(campo, idErro, condicao) {
                const spanErro = document.getElementById(idErro);
                if (condicao) {
                    campo.classList.add('input-erro');
                    spanErro.style.display = 'block';
                    formValido = false;
                } else {
                    campo.classList.remove('input-erro');
                    spanErro.style.display = 'none';
                }
            }

            validarCampo(nome, 'erro-nome', nome.value.trim() === '');
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validarCampo(email, 'erro-email', !emailRegex.test(email.value.trim()));
            
            validarCampo(assunto, 'erro-assunto', assunto.value === '');
            validarCampo(mensagem, 'erro-mensagem', mensagem.value.trim() === '');

            // Se o formulário for válido, faz o envio real
            if (formValido) {
                // Muda o texto do botão para mostrar que está carregando
                btnEnviar.textContent = "Enviando...";
                btnEnviar.disabled = true;

                // Envia os dados para o FormSubmit via AJAX com o seu e-mail
                fetch("https://formsubmit.co/ajax/richard.rezende@outlook.com", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        Nome: nome.value,
                        Email: email.value,
                        Assunto: assunto.value,
                        Mensagem: mensagem.value
                    })
                })
                .then(response => response.json())
                .then(data => {
                    // Deu certo! Mostra a mensagem e limpa o form
                    msgSucesso.style.display = 'block';
                    formContato.reset(); 
                    btnEnviar.textContent = "Enviar Mensagem";
                    btnEnviar.disabled = false;

                    setTimeout(() => {
                        msgSucesso.style.display = 'none';
                    }, 5000);
                })
                .catch(error => {
                    // Se der erro na internet ou no servidor
                    alert("Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.");
                    btnEnviar.textContent = "Enviar Mensagem";
                    btnEnviar.disabled = false;
                });
            }
        });
    }
});