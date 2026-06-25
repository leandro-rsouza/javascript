// VAR: Aceita ser redeclarado.
nome = "Carlos";
sobrenome = "Souza";
idade = 17;

pessoa = nome + ' ' + sobrenome;
info1 = idade + 10 + ' ' + nome; // Entende Como Cálculo, Pois O Número Inteiro Vem Primeiro
info2 = nome + ' ' + idade + 10; // Não Entende Como Cálculo, Pois A String Vem Primeiro

document.write(pessoa + '<br>');
document.write(info1, '<br>');
document.write(info2, '<br>');


