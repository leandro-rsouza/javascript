pessoa = [' Carlos', ' Leandro', ' 24'];

document.write("<b> Array: </b>" + pessoa);
document.write("<br> <b> Número de Elementos no Array: </b>" + pessoa.length);
document.write("<br> <b> Último Elemento do Array: </b>" + pessoa[pessoa.length - 1]);

document.write("<hr>");

pessoa[pessoa.length] = ' Acadêmico';
pessoa.push(' Engenharia');
document.write("<b> Adicionando Novos Elementos no Array: </b>" + pessoa);

document.write("<hr>");

pessoa[0] = ' Leandro';
pessoa[1] = ' Souza';
document.write("<b> Trocando Elementos no Índices 0 e 1: </b>" + pessoa);

document.write("<hr>");
aluno = new Array(' Roberto', ' Fernandes', ' 18');
document.write("<b> Outro Array: </b>" + aluno);
document.write("<br> <b> É um Array: </b>" + Array.isArray(aluno));

aluno.pop();
document.write("<br> <b> Removendo O último Item: </b>" + aluno);
aluno.shift();
document.write("<br> <b> Removendo O Primeiro Item: </b>" + aluno);
aluno.unshift("Carlos");
document.write("<br> <b> Adicionando O Primeiro Item: </b>" + aluno);
aluno.splice(1, 1, 'Renato', 'Wesley'); // 1: Adicionar a partir do índice, 1: Deletar e adicionar a partir do índice
document.write("<br> <b> Substituindo O Segundo Item: </b>" + aluno);

superLista = pessoa.concat(aluno); // Mais de uma lista podem ser concatenadas: superLista = pessoa.concat(aluno1, aluno2);
document.write("<br> <b> Concatenando As Duas Listas: </b>" + superLista);

document.write("<hr>");
jogadores = ['Carlos', 'Ribamar', 'Neymar', 'Messi', 'Cristiano Ronaldo', 'Isla'];
craques = jogadores.slice(2,5);
document.write("<b> Jogadores: </b>" + jogadores.join(", "));
document.write("<br> <b> Craques: </b>" + craques.join(", "));

ordem = jogadores.sort();
desordem = jogadores.reverse();
document.write("<br> <b> Jogadores Em Ordem Alfabética Crescente: </b>" + ordem.join(", "));
document.write("<br> <b> Jogadores Em Ordem Alfabética Decrescente: </b>" + desordem.join(", "));

document.write("<hr>");
numeros = [40, 100, 1, 5 ,25, 10];
document.write("<b> Números: </b>" + numeros.join(', '));
ordNum = numeros.sort(function(a,b){return a-b}); // Em ordem decrescente: ordNum = numeros.sort(function(a,b){return b-a}); 
document.write("<br> <b> Em Ordem Númerica: </b>" + ordNum);

document.write("<br> <b> Número Menor: </b>" + Math.min.apply(null, numeros));
document.write("<br> <b> Número Maior: </b>" + Math.max.apply(null, numeros));

function filtragem(value, index, array){ return value > 20; }
maior20 = numeros.filter(filtragem); // Números maiores que 20
document.write("<br> <b> Filtragem: </b>" + maior20);