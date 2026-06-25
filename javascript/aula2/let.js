// LET: Não aceita ser redeclarado.

let x = 10;

{ // Início de um outro escopo:
    let x = 2;
    document.write('Valor do LET: ', x, '<br>');
} // Fim do escopo.

document.write('Valor do LET: ', x, '<br>');