// ============================================
// VARIÁVEIS GLOBAIS
// ============================================

let graficoPizza = null; // Variável para armazenar o gráfico

// ============================================
// FUNÇÕES DE FORMATAÇÃO
// ============================================

/**
 * Formata um valor numérico para o formato de moeda brasileira (R$)
 * @param {number} valor - Valor a ser formatado
 * @returns {string} Valor formatado como R$ X.XXX,XX
 */
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// ============================================
// FUNÇÃO PRINCIPAL DE CÁLCULO
// ============================================

/**
 * Calcula a divisão do salário nas categorias definidas
 * @param {number} salario - Valor do salário mensal
 */
function calcularDivisaoSalario(salario) {
    // Porcentagens de cada categoria
    const porcentagens = {
        necessidades: 0.50,  // 50%
        economia: 0.20,      // 20%
        educacao: 0.15,      // 15%
        lazer: 0.10,         // 10%
        doacoes: 0.05        // 5%
    };

    // Calcula os valores para cada categoria
    const valores = {
        necessidades: salario * porcentagens.necessidades,
        economia: salario * porcentagens.economia,
        educacao: salario * porcentagens.educacao,
        lazer: salario * porcentagens.lazer,
        doacoes: salario * porcentagens.doacoes
    };

    // Atualiza os valores na interface
    atualizarInterface(valores);
    
    // Atualiza o gráfico
    atualizarGrafico(valores);
    
    // Mostra a seção de resultados
    document.getElementById('resultados').style.display = 'block';
    
    // Scroll suave até os resultados
    document.getElementById('resultados').scrollIntoView({ 
        behavior: 'smooth',
        block: 'nearest'
    });
}

// ============================================
// ATUALIZAÇÃO DA INTERFACE
// ============================================

/**
 * Atualiza os valores exibidos nos cards
 * @param {Object} valores - Objeto com os valores calculados
 */
function atualizarInterface(valores) {
    document.getElementById('necessidades').textContent = formatarMoeda(valores.necessidades);
    document.getElementById('economia').textContent = formatarMoeda(valores.economia);
    document.getElementById('educacao').textContent = formatarMoeda(valores.educacao);
    document.getElementById('lazer').textContent = formatarMoeda(valores.lazer);
    document.getElementById('doacoes').textContent = formatarMoeda(valores.doacoes);
}

// ============================================
// FUNÇÃO DO GRÁFICO
// ============================================

/**
 * Cria ou atualiza o gráfico de pizza com os valores calculados
 * @param {Object} valores - Objeto com os valores calculados
 */
function atualizarGrafico(valores) {
    const ctx = document.getElementById('graficoPizza').getContext('2d');
    
    // Se já existe um gráfico, destroi antes de criar um novo
    if (graficoPizza) {
        graficoPizza.destroy();
    }
    
    // Cria o novo gráfico
    graficoPizza = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: [
                'Necessidades Básicas (50%)',
                'Economia / Reserva (20%)',
                'Educação / Cursos (15%)',
                'Lazer (10%)',
                'Doações / Caridade (5%)'
            ],
            datasets: [{
                data: [
                    valores.necessidades,
                    valores.economia,
                    valores.educacao,
                    valores.lazer,
                    valores.doacoes
                ],
                backgroundColor: [
                    '#3498db',  // Azul - Necessidades
                    '#27ae60',  // Verde - Economia
                    '#9b59b6',  // Roxo - Educação
                    '#e67e22',  // Laranja - Lazer
                    '#e74c3c'   // Vermelho - Doações
                ],
                borderColor: '#ffffff',
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        },
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatarMoeda(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ============================================
// VALIDAÇÃO E EVENTOS
// ============================================

/**
 * Valida o valor do salário inserido
 * @param {string} valor - Valor inserido no input
 * @returns {boolean} True se válido, False caso contrário
 */
function validarSalario(valor) {
    const salario = parseFloat(valor);
    
    if (isNaN(salario) || salario <= 0) {
        alert('Por favor, digite um valor válido maior que zero.');
        return false;
    }
    
    if (salario > 1000000) {
        alert('Por favor, digite um valor mais realista (menor que R$ 1.000.000,00).');
        return false;
    }
    
    return true;
}

/**
 * Função principal executada ao clicar no botão calcular
 */
function executarCalculo() {
    const inputSalario = document.getElementById('salario');
    const valorSalario = inputSalario.value.trim();
    
    // Valida o valor
    if (!validarSalario(valorSalario)) {
        inputSalario.focus();
        return;
    }
    
    // Converte para número e calcula
    const salario = parseFloat(valorSalario);
    calcularDivisaoSalario(salario);
}

// ============================================
// EVENT LISTENERS
// ============================================

// Event listener para o botão calcular
document.addEventListener('DOMContentLoaded', function() {
    const btnCalcular = document.getElementById('calcular');
    const inputSalario = document.getElementById('salario');
    
    // Calcula ao clicar no botão
    btnCalcular.addEventListener('click', executarCalculo);
    
    // Calcula ao pressionar Enter no input
    inputSalario.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            executarCalculo();
        }
    });
    
    // Scroll suave para os links do menu
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Foca no input quando a página carrega (se estiver na seção calculadora)
    if (window.location.hash === '#calculadora') {
        setTimeout(() => {
            inputSalario.focus();
        }, 500);
    }
});

// ============================================
// FUNÇÃO DE INICIALIZAÇÃO (OPCIONAL)
// ============================================

/**
 * Inicializa a aplicação quando a página carrega
 */
function inicializar() {
    console.log('Calculadora Salarial - Educação Financeira');
    console.log('Sistema inicializado com sucesso!');
}

// Executa a inicialização quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}

