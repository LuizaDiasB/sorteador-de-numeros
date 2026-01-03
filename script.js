const form = document.getElementById('sorteioForm');
const errorMessage = document.getElementById('errorMessage');
const resultadoSection = document.getElementById('resultadoSection');
const numerosContainer = document.getElementById('numerosContainer');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    errorMessage.classList.remove('show');
            
        const quantidade = parseInt(document.getElementById('quantidade').value);
        const minimo = parseInt(document.getElementById('minimo').value);
        const maximo = parseInt(document.getElementById('maximo').value);
        const naoRepetir = document.getElementById('naoRepetir').checked;

        if (!validarEntradas(quantidade, minimo, maximo, naoRepetir)) {
            return;
            }

            const numerosSorteados = sortearNumeros(quantidade, minimo, maximo, naoRepetir);
            exibirResultados(numerosSorteados);
        });

        function validarEntradas(qtd, min, max, naoRepetir) {
            if (isNaN(qtd) || isNaN(min) || isNaN(max)) {
                mostrarErro('Por favor, preencha todos os campos.');
                return false;
            }

            if (qtd <= 0) {
                mostrarErro('A quantidade deve ser maior que zero.');
                return false;
            }

            if (max <= min) {
                mostrarErro('O valor máximo deve ser maior que o valor mínimo.');
                return false;
            }

            if (naoRepetir) {
                const intervaloDisponivel = max - min + 1;
                if (qtd > intervaloDisponivel) {
                    mostrarErro(`Não é possível sortear ${qtd} números únicos no intervalo de ${min} a ${max}. O intervalo possui apenas ${intervaloDisponivel} números.`);
                    return false;
                }
            }

            return true;
        }

        function sortearNumeros(qtd, min, max, naoRepetir) {
            const numeros = [];

            if (naoRepetir) {
                const disponveis = [];
                for (let i = min; i <= max; i++) {
                    disponveis.push(i);
                }

                for (let i = 0; i < qtd; i++) {
                    const idx = Math.floor(Math.random() * disponveis.length);
                    numeros.push(disponveis[idx]);
                    disponveis.splice(idx, 1);
                }
            } else {
                for (let i = 0; i < qtd; i++) {
                    const num = Math.floor(Math.random() * (max - min + 1)) + min;
                    numeros.push(num);
                }
            }

            return numeros;
        }

        function exibirResultados(numeros) {
            numerosContainer.innerHTML = '';
            
            numeros.forEach((num, index) => {
                const div = document.createElement('div');
                div.className = 'numero-item';
                div.textContent = num;
                div.style.animationDelay = `${index * 0.1}s`;
                numerosContainer.appendChild(div);
            });

            resultadoSection.classList.add('show');
            resultadoSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function mostrarErro(mensagem) {
            errorMessage.textContent = mensagem;
            errorMessage.classList.add('show');
        }