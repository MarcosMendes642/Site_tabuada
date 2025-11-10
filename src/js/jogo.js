document.addEventListener('DOMContentLoaded', function() {
    // SÓ AQUI buscamos os elementos
    const perguntas = document.getElementById('perguntas');
    const respostas = document.getElementById('respostas');
    const nextbtn = document.getElementById('proximo');
    const placarElemento = document.getElementById('placar');
    const tempoElemento = document.getElementById('tempo');
    const btnhome = document.getElementById('homebtn');

    // o elemento com id="num" não está sendo usado, pode ser removido ou ignorado.

    // Verificar se elementos existem
    if (!perguntas || !respostas || !nextbtn || !placarElemento || !tempoElemento) {
        console.error('Elementos não encontrados! Verifique os IDs no HTML.');
        return;
    }
    //VARIAVEIS
    let rps_correta;
    let pontos = 0;
    let tempo_restante = 30;
    let cronometroInterval; 
    let rodadas_respondidas = 0;
    let tempo_inicial_rodada = 30;



    // Função para atualizar o placar
    function atualizarPlacar(){
        placarElemento.textContent = `Pontuação: ${pontos}`;
    }

    // Função para parar o cronômetro
    function pararCronometro(){ 
        clearInterval(cronometroInterval);
    }

    // Função do cronômetro
    function IniciarCronometro(){
        tempo_restante = tempo_inicial_rodada;
        tempoElemento.textContent = `Tempo: ${tempo_restante}s`

        // limpar cronômetro anterior
        if (cronometroInterval){
            clearInterval(cronometroInterval);
        }

        cronometroInterval = setInterval(() =>{ 
           tempo_restante--;
           tempoElemento.textContent = `Tempo: ${tempo_restante}s`;

           if(tempo_restante <= 0) {
             clearInterval(cronometroInterval) 
             finalizarjogo()
           }
        }, 1000)
    }

    function finalizarjogo(){
        perguntas.textContent = 'Tempo esgotado!';
        respostas.innerHTML = '';
        nextbtn.style.display = 'none';
        btnhome.style.display = 'none';
        
    }

    //verificar resposta
    function verificarResposta(btn, respostaSelecionada) {
        pararCronometro(); // AGORA FUNCIONA

        const botoes = respostas.querySelectorAll('button');
        
        botoes.forEach(b => {
            b.classList.remove('correct', 'wrong');
            b.disabled = true;
        });
        
        //ver se a respsota ta certa
        if (respostaSelecionada === rps_correta) {
            btn.classList.add('correct');
            //Calcular os Pontos
            const PontosdaRodada = tempo_restante + 1;
            pontos += PontosdaRodada;
            atualizarPlacar()
            rodadas_respondidas++;
            
            console.log(`Resposta correta! Pontos ganhos: ${PontosdaRodada}`) 
        } else {
            btn.classList.add('wrong');
            botoes.forEach(b => {
                if (parseInt(b.textContent) === rps_correta) {
                    b.classList.add('correct');
                }
            });
        }
        
        nextbtn.style.display = 'block';
        btnhome.style.display = 'block';
    }
    
    //criar as perguntas
    function gerarpergunta(){
        //diminuição do conometro de 5sgd
        if(rodadas_respondidas>0 && rodadas_respondidas %5===0 && tempo_inicial_rodada >5){
            tempo_inicial_rodada -=5;
        }
        if(tempo_inicial_rodada<5){
            tempo_inicial_rodada = 5;
        }
        IniciarCronometro(); 

        perguntas.innerHTML = '';
        respostas.innerHTML = '';
        nextbtn.style.display = 'none';
        btnhome.style.display = 'none';
        
        //criar de forma aletaroria as perguntas
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        rps_correta = num1 * num2;

        perguntas.textContent = `${num1} X ${num2} é igual a?`;
        
        const opcoes = new Set();
        opcoes.add(rps_correta);
        
        while (opcoes.size < 4) {
            const errada = Math.floor(Math.random() * 100) + 1;
            opcoes.add(errada);
        }

        const opcoesEmbaralhadas = Array.from(opcoes).sort(() => Math.random() - 0.5);

        opcoesEmbaralhadas.forEach(opcao => {
            const btn = document.createElement('button');
            btn.textContent = opcao;
            btn.onclick = () => verificarResposta(btn, opcao);
            respostas.appendChild(btn);
        });
    }

    

    nextbtn.addEventListener('click', gerarpergunta);
    
    // Chamadas iniciais
    atualizarPlacar()
    gerarpergunta();
});