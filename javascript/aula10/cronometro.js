function ativarContagem(){
    tempo = setInterval(function () {
        cronometro = document.getElementById('tempo').innerHTML;
        soma = parseInt(cronometro) - 1;

        if(soma === 0){
            document.getElementById('tempo').innerHTML = "Tempo Esgotado!";
            pararContagem();
        } else {
            document.getElementById('tempo').innerHTML = soma;
        }
    }, 1000)
}

function pararContagem(){
    clearInterval(tempo);
}

function active(){
    document.getElementById('painel').innerHTML = "Começou A Contagem!";
    tempo = setTimeout(function () {
        document.getElementById('painel').innerHTML = "Acabou A Contagem";
    }, 5000)
}

function stop(){
    clearTimeout(tempo);
}
