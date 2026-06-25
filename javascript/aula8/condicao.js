function verifica(){
input = document.getElementById('teste').value;
    if(input == "" || input == null){
        p = document.getElementById('aviso');
        p.innerHTML = 'O Campo Está Vazio!';
        p.style.color = 'red';
    } else {
        p = document.getElementById('aviso');
        p.innerHTML = 'Teste Aprovado!';
        p.style.color = 'green';
    }   
}

function verificaCor(){
    cor = document.getElementById('teste2').value;
    cor = cor.toLowerCase();
    
    switch(cor){
        case 'azul':
        document.body.style.backgroundColor = 'blue';
        break;

        case 'vermelho':
        document.body.style.backgroundColor = 'red';
        break;
        
        case 'amarelo':
        document.body.style.backgroundColor = 'yellow';
        break;
    default:
        p = document.getElementById('aviso2');
        p.innerHTML = "Cor Não Cadastrada!"
    }
}