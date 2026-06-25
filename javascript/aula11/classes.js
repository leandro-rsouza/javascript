class Carro {
    constructor(m, a, c){
        this.modelo = m;
        this.ano = a;
        this.cor = c;
    }
}

fiat = new Carro('Uno', 2010, 'Preto');

desc = [fiat.modelo, fiat.ano, fiat.cor];
document.write("<br> Carro: " + desc.join(', '));