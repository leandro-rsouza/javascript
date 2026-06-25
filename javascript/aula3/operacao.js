v1 = 12;
v2 = 3;
v3 = 4;
v4 = 6;

document.write('<b> Valor de V1 = ', v1, '<br> </b>');
document.write('<b> Valor de V2 = ', v2, '<br> </b>');
document.write('<b> Valor de V3 = ', v3, '<br> </b>');
document.write('<b> Valor de V4 = ', v4, '<br> </b>');
document.write('<hr>');

// Operadores Aritméticos:
soma = v1 + v2;
sub = v1 - v2;
mult = v1 * v2;
div = v1 / v2;

document.write('Soma = ', soma, '<br>');
document.write('Subtração = ', sub, '<br>');
document.write('Multiplicação = ', mult, '<br>');
document.write('Divisão = ', div, '<br>');

document.write('<hr>');

// Operadores de Incremento:
v1 += 1;
v2 -= 1;
v3 *= 2;
v4 /= 2;

document.write('Valor de V1 Somado Com 1 = ', v1, '<br>');
document.write('Valor de V2 Substraído Com 1 = ', v2, '<br>');
document.write('Valor de V3 Multipliacação Com 2 = ', v3, '<br>');
document.write('Valor de V4 Divisão Com 2 = ', v4, '<br>');

document.write('<hr>');

// Operadores Relacionais:

ver1 = (v1 < 11);
ver2 = (v2 <= 3);
ver3 = (v3 == 4);
ver4 = (v4 === '6');

document.write('Valor de V1 é Menor que 11 = ', ver1, '<br>');
document.write('Valor de V2 é Menor ou Igual a 3 = ', ver2, '<br>');
document.write('Valor de V3 é Igual a 4 = ', ver3, '<br>');
document.write('Valor de V4 é Igual e do Mesmo Tipo de 6 = ', ver3, '<br>');

document.write('<hr>');

// Operadores Ternário: 

ter1 = (v1 < 11)?'Igual a 11':'Não é igual a 11';
ter2 = (v1 == 13)?'Igual a 13':'Não é igual a 13';

document.write('Valor de V1 é Igual a 11 = ', ter1, '<br>');
document.write('Valor de V2 é Igual a 13 = ', ter2, '<br>');

document.write('<hr>');

// Operadores Lógicos:

ter3 = (v3 > 7 && v3 <= 11)?'Sim':'Não está entre 7 e 11';
ter4 = (v4 == 2 || v4 < 2)?'Sim':'Não';

document.write('Valor de V3 está entre 7 e 11 = ', ter3, '<br>');
document.write('Valor de V4 está é Igual a 2 ou é Menor que 2 = ', ter4, '<br>');