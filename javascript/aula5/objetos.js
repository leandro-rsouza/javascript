const carro = {
    marca: 'Ford',
    modelo: 'KA',
    placa: 'abc-123',
    cor: 'Preto',
    buzina: function() {
        alert('BIIIIIIIII');
    },
    completo: function() {
        return "Marca do Carro: " + this.marca + " e Modelo: " + this.modelo;
    }
};

document.write(carro.completo());
