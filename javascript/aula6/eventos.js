function ola(){
    alert("Botão Clicado!");
}

function cumprimento(){
    alert("Seja Bem-Vindo!");
}

function mudaVermelho(){
    div = document.getElementById("teste");
    div.style.backgroundColor = "red";
}

function mudaAzul(){
    div = document.getElementById("teste");
    div.style.backgroundColor = "blue";
}

function adiciona(){
    p = document.getElementById("texto");
    p.append(" Mouse Movido");
}

function clicou(){
    div = document.getElementById("teste2");
    div.style.backgroundColor = "yellow";
}

function soltou(){
    div = document.getElementById("teste2");
    div.style.backgroundColor = "green";
}

function limpaTexto(){
    document.getElementById("campo").value = "";
}

function mudou(){
    alert("Mudança Acrescentada!");
}

function saiu(){
    alert("Saiu de Foco!"); 
}

function tecla1(){
    input = document.getElementById("campo2").value;
    p = document.getElementById("texto2");
    p.append(" " + input);
}

function tecla2(){
    input = document.getElementById("campo3").value;
    p = document.getElementById("texto3");
    p.append(" " + input);
}

function tecla3(){
    input = document.getElementById("campo4").value;
    p = document.getElementById("texto4");
    p.append(" " + input);
}