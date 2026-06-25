carro = {
    marca: "Fiat",
    modelo: "Uno",
    ano: 2012,
    motor: ["1.6","1.4","1.0"]
}

texto = JSON.stringify(carro);

document.write("<b>Formato em texto:</b> <br>" + texto);

obj = JSON.parse(texto);

document.write("<hr>");

document.write("Marca: " + obj.marca);
document.write("<br> Modelo: " + obj.modelo);
document.write("<br> Ano: " + obj.ano);
document.write("<br> Motor: " + obj.motor[1]);

function buscarCEP(){
    input = document.getElementById('cep').value;

    ajax = new XMLHttpRequest();
        ajax.open('GET', 'https://viacep.com.br/ws/' + input + '/json');
        ajax.send();

    ajax.onload = function (){
        document.getElementById('texto').innerHTML = this.responseText;
        obj = JSON.parse(this.responseText);
        logradouro = obj.logradouro;
        bairro = obj.bairro;
        cidade = obj.localidade;
        estado = obj.uf;

        p = document.getElementById('texto');
        p.innerHTML = "<b>Logradouro:</b> " + logradouro + "<br> <b>Bairro:</b> " + bairro + "<br> <b>Cidade:</b> " + cidade + "<br> <b>Estado:</b> " + estado;
    }
}