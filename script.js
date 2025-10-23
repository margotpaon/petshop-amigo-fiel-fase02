/* ========================================
   PetShop Amigo Fiel - script.js
   Fase 2 - JavaScript Customizado
   ======================================== */

// === Aguarda o carregamento completo do DOM ===
document.addEventListener('DOMContentLoaded', function() {
    
    // === FUNÇÃO 1: Relógio Digital em Tempo Real ===
    function atualizarRelogio() {
        const elementoRelogio = document.getElementById('relogio');
        
        if (elementoRelogio) {
            const agora = new Date();
            
            // Formata a data e hora
            const dia = String(agora.getDate()).padStart(2, '0');
            const mes = String(agora.getMonth() + 1).padStart(2, '0');
            const ano = agora.getFullYear();
            const horas = String(agora.getHours()).padStart(2, '0');
            const minutos = String(agora.getMinutes()).padStart(2, '0');
            const segundos = String(agora.getSeconds()).padStart(2, '0');
            
            // Dia da semana
            const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 
                                'Quinta-feira', 'Sexta-feira', 'Sábado'];
            const diaSemana = diasSemana[agora.getDay()];
            
            // Exibe no formato: Dia da semana, DD/MM/YYYY - HH:MM:SS
            elementoRelogio.textContent = `${diaSemana}, ${dia}/${mes}/${ano} - ${horas}:${minutos}:${segundos}`;
        }
    }
    
    // Atualiza o relógio a cada segundo
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);
    
    
    // === FUNÇÃO 2: Verificação de Horário de Funcionamento ===
    function verificarHorarioFuncionamento() {
        const agora = new Date();
        const diaSemana = agora.getDay(); // 0 = Domingo, 6 = Sábado
        const hora = agora.getHours();
        
        let mensagem = '';
        let tipoAlerta = '';
        
        // Verifica se está aberto
        if (diaSemana === 0) {
            // Domingo - Fechado
            mensagem = '⚠️ Hoje estamos fechados. Retornaremos na Segunda-feira às 8h!';
            tipoAlerta = 'warning';
        } else if (diaSemana === 6) {
            // Sábado - 8h às 14h
            if (hora >= 8 && hora < 14) {
                mensagem = '✅ Estamos abertos! Horário de Sábado: 8h às 14h';
                tipoAlerta = 'success';
            } else {
                mensagem = '⚠️ Hoje estamos fechados. Voltaremos na Segunda-feira às 8h!';
                tipoAlerta = 'warning';
            }
        } else {
            // Segunda a Sexta - 8h às 18h
            if (hora >= 8 && hora < 18) {
                mensagem = '✅ Estamos abertos! Horário: 8h às 18h';
                tipoAlerta = 'success';
            } else if (hora < 8) {
                mensagem = '⏰ Ainda não estamos abertos. Abrimos às 8h!';
                tipoAlerta = 'info';
            } else {
                mensagem = '⚠️ Já encerramos o expediente. Retornaremos amanhã às 8h!';
                tipoAlerta = 'warning';
            }
        }
        
        // Cria e exibe o alerta de horário
        const alertaHorario = document.getElementById('alertaHorario');
        if (alertaHorario) {
            alertaHorario.className = `alert alert-${tipoAlerta} text-center`;
            alertaHorario.textContent = mensagem;
        }
    }
    
    // Executa verificação de horário
    verificarHorarioFuncionamento();
    
    
    // === FUNÇÃO 3: Validação de Formulário de Agendamento ===
    const formAgendamento = document.getElementById('formAgendamento');
    
    if (formAgendamento) {
        formAgendamento.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Valida campos obrigatórios
            if (!formAgendamento.checkValidity()) {
                event.stopPropagation();
                formAgendamento.classList.add('was-validated');
                mostrarAlerta('Por favor, preencha todos os campos obrigatórios!', 'danger');
                return;
            }
            
            // Valida data do agendamento (não pode ser no passado)
            const dataAgendamento = document.getElementById('dataAgendamento').value;
            const horaAgendamento = document.getElementById('horaAgendamento').value;
            
            if (dataAgendamento && horaAgendamento) {
                const dataHoraAgendamento = new Date(dataAgendamento + 'T' + horaAgendamento);
                const agora = new Date();
                
                if (dataHoraAgendamento < agora) {
                    mostrarAlerta('A data e hora do agendamento não podem ser no passado!', 'danger');
                    return;
                }
                
                // Verifica se o dia selecionado é domingo
                if (dataHoraAgendamento.getDay() === 0) {
                    mostrarAlerta('Não atendemos aos domingos. Por favor, escolha outro dia.', 'warning');
                    return;
                }
                
                // Verifica horário de funcionamento
                const hora = dataHoraAgendamento.getHours();
                const diaSemana = dataHoraAgendamento.getDay();
                
                if (diaSemana === 6 && (hora < 8 || hora >= 14)) {
                    mostrarAlerta('No sábado, nosso horário é das 8h às 14h.', 'warning');
                    return;
                } else if (diaSemana !== 6 && (hora < 8 || hora >= 18)) {
                    mostrarAlerta('Nosso horário de atendimento é das 8h às 18h (Segunda a Sexta).', 'warning');
                    return;
                }
            }
            
            // Se passou por todas as validações
            mostrarAlerta('Agendamento realizado com sucesso! Entraremos em contato em breve.', 'success');
            
            // Limpa o formulário após 2 segundos
            setTimeout(() => {
                formAgendamento.reset();
                formAgendamento.classList.remove('was-validated');
            }, 2000);
        });
    }
    
    
    // === FUNÇÃO 4: Cálculo Dinâmico de Preço ===
    const selectPorte = document.getElementById('portePet');
    const selectServico = document.getElementById('tipoServico');
    const selectTelebusca = document.getElementById('telebusca');
    const elementoPreco = document.getElementById('precoTotal');
    
    function calcularPreco() {
        if (!selectPorte || !selectServico || !selectTelebusca || !elementoPreco) return;
        
        // Tabela de preços
        const precos = {
            'pequeno': 50,
            'medio': 70,
            'grande': 90,
            'gigante': 120
        };
        
        const taxasTelebusca = {
            'pequeno': 25,
            'medio': 30,
            'grande': 35,
            'gigante': 40
        };
        
        const porte = selectPorte.value;
        const telebusca = selectTelebusca.value;
        
        let precoTotal = 0;
        
        if (porte && precos[porte]) {
            precoTotal = precos[porte];
            
            // Adiciona taxa de tele-busca se selecionado
            if (telebusca === 'sim') {
                precoTotal += taxasTelebusca[porte];
            }
            
            elementoPreco.textContent = `R$ ${precoTotal.toFixed(2)}`;
            elementoPreco.className = 'h3 text-success fw-bold';
        } else {
            elementoPreco.textContent = 'Selecione o porte do pet';
            elementoPreco.className = 'h5 text-muted';
        }
    }
    
    // Adiciona eventos de mudança
    if (selectPorte) selectPorte.addEventListener('change', calcularPreco);
    if (selectServico) selectServico.addEventListener('change', calcularPreco);
    if (selectTelebusca) selectTelebusca.addEventListener('change', calcularPreco);
    
    
    // === FUNÇÃO 5: Máscara para CPF ===
    const inputCPF = document.getElementById('cpf');
    
    if (inputCPF) {
        inputCPF.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            
            if (valor.length <= 11) {
                valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
                valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
                valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            }
            
            e.target.value = valor;
        });
    }
    
    
    // === FUNÇÃO 6: Máscara para Telefone ===
    const inputTelefone = document.getElementById('telefone');
    
    if (inputTelefone) {
        inputTelefone.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            
            if (valor.length <= 11) {
                if (valor.length <= 10) {
                    valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
                    valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
                } else {
                    valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
                    valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
                }
            }
            
            e.target.value = valor;
        });
    }
    
    
    // === FUNÇÃO 7: Validação de CPF ===
    function validarCPF(cpf) {
        cpf = cpf.replace(/\D/g, '');
        
        if (cpf.length !== 11) return false;
        
        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1{10}$/.test(cpf)) return false;
        
        // Validação do primeiro dígito verificador
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let resto = 11 - (soma % 11);
        let digitoVerificador1 = resto > 9 ? 0 : resto;
        
        if (digitoVerificador1 !== parseInt(cpf.charAt(9))) return false;
        
        // Validação do segundo dígito verificador
        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }
        resto = 11 - (soma % 11);
        let digitoVerificador2 = resto > 9 ? 0 : resto;
        
        return digitoVerificador2 === parseInt(cpf.charAt(10));
    }
    
    if (inputCPF) {
        inputCPF.addEventListener('blur', function(e) {
            const cpf = e.target.value;
            
            if (cpf && !validarCPF(cpf)) {
                mostrarAlerta('CPF inválido! Por favor, verifique o número digitado.', 'danger');
                e.target.classList.add('is-invalid');
            } else if (cpf) {
                e.target.classList.remove('is-invalid');
                e.target.classList.add('is-valid');
            }
        });
    }
    
    
    // === FUNÇÃO 8: Mostrar Alertas Dinâmicos ===
    function mostrarAlerta(mensagem, tipo = 'info') {
        // Remove alertas anteriores
        const alertasAntigos = document.querySelectorAll('.alert-dinamico');
        alertasAntigos.forEach(alerta => alerta.remove());
        
        // Cria novo alerta
        const alerta = document.createElement('div');
        alerta.className = `alert alert-${tipo} alert-dismissible fade show alert-dinamico`;
        alerta.setAttribute('role', 'alert');
        alerta.innerHTML = `
            ${mensagem}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
        `;
        
        // Insere no topo do main
        const main = document.querySelector('main');
        if (main) {
            main.insertBefore(alerta, main.firstChild);
            
            // Remove automaticamente após 5 segundos
            setTimeout(() => {
                alerta.classList.remove('show');
                setTimeout(() => alerta.remove(), 150);
            }, 5000);
        }
    }
    
    
    // === FUNÇÃO 9: Smooth Scroll para Links Internos ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const elemento = document.querySelector(href);
                if (elemento) {
                    elemento.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    
    // === FUNÇÃO 10: Animação de Entrada ao Scroll ===
    const observador = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });
    
    // Observa cards e seções
    document.querySelectorAll('.card, section').forEach(elemento => {
        observador.observe(elemento);
    });
    
    
    // === FUNÇÃO 11: Contador de Caracteres para Textarea ===
    const textareas = document.querySelectorAll('textarea[maxlength]');
    
    textareas.forEach(textarea => {
        const maxLength = textarea.getAttribute('maxlength');
        const contadorId = `contador-${textarea.id}`;
        
        // Cria elemento contador
        const contador = document.createElement('small');
        contador.id = contadorId;
        contador.className = 'text-muted';
        contador.textContent = `0/${maxLength} caracteres`;
        
        textarea.parentNode.appendChild(contador);
        
        // Atualiza contador
        textarea.addEventListener('input', function() {
            const atual = this.value.length;
            contador.textContent = `${atual}/${maxLength} caracteres`;
            
            if (atual > maxLength * 0.9) {
                contador.className = 'text-warning fw-bold';
            } else {
                contador.className = 'text-muted';
            }
        });
    });
    
    
    // === FUNÇÃO 12: Tooltip Bootstrap ===
    const tooltipTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    
    // === FUNÇÃO 13: Confirmação antes de Limpar Formulário ===
    const botoesReset = document.querySelectorAll('button[type="reset"], input[type="reset"]');
    
    botoesReset.forEach(botao => {
        botao.addEventListener('click', function(e) {
            if (!confirm('Deseja realmente limpar todos os campos do formulário?')) {
                e.preventDefault();
            }
        });
    });
    
    
    // === FUNÇÃO 14: Carregamento de Imagens com Lazy Loading ===
    if ('IntersectionObserver' in window) {
        const imagensLazy = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        imagensLazy.forEach(img => imageObserver.observe(img));
    }
    
    
    // === Mensagem de Console ===
    console.log('%c🐾 PetShop Amigo Fiel - Fase 2', 'color: #0d6efd; font-size: 20px; font-weight: bold;');
    console.log('%cSistema carregado com sucesso!', 'color: #198754; font-size: 14px;');
    
});

// === FUNÇÃO EXTERNA: Inicializa Carrossel com Autoplay Customizado ===
window.addEventListener('load', function() {
    const carouselElement = document.getElementById('carouselPrincipal');
    
    if (carouselElement) {
        // Pausa o carrossel ao passar o mouse
        carouselElement.addEventListener('mouseenter', function() {
            const carousel = bootstrap.Carousel.getInstance(carouselElement);
            if (carousel) carousel.pause();
        });
        
        // Retoma o carrossel ao sair com o mouse
        carouselElement.addEventListener('mouseleave', function() {
            const carousel = bootstrap.Carousel.getInstance(carouselElement);
            if (carousel) carousel.cycle();
        });
    }
});
