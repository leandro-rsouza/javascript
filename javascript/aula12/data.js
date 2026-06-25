date = new Date();
data = date.getDate();
mes = date.getMonth() + 1;
ano = date.getFullYear();

hora = date.getHours();
min = date.getMinutes();
sec = date.getSeconds();

function addZero(x){
    return (x<10) ? '0'+x : ''+x;
}

dataPadrao = addZero(data) + '/' + addZero(mes) + '/' + addZero(ano);
horaPadrao = hora + ':' + min + ':' + addZero(sec);

document.write("<br> Data: " + dataPadrao);
document.write("<br> Hora: " + horaPadrao);

dataInicial = new Date();
dataFinal = new Date(ano, 11, 31);

diferenca = dataFinal.getTime() - dataInicial.getTime();

diferencaDias = Math.ceil(diferenca / (24 * 60 * 60 * 1000));
document.write("<br> <b>Faltam " + diferencaDias + " dias pro ano acabar!</b>");