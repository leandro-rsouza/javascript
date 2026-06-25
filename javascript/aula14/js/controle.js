cont = 0;
input = document.getElementById('inputTarefa');
btnAdd = document.getElementById('btn-add');
main = document.getElementById('areaLista');

function addTarefa(){
    valorInput = input.value;

    if((valorInput !== '') && (valorInput !== null) && (valorInput !== undefined)) {
        
        ++cont;

        novoItem = 
        `<div id="${cont}" class="item">
            <div onclick="marcarTarefa(${cont})" class="item-icone">
                <i id="icone_${cont}" class="mdi mdi-circle-outline"> </i>
            </div>
            <div onclick="marcarTarefa(${cont})" class="item-nome">
                ${valorInput.toUpperCase()}
            </div>
            <div class="item-botao">
                <button onclick="deletar(${cont})" class="delete"> <i class="mdi mdi-delete"> </i> Deletar </button>
            </div>
        </div>`;

        main.innerHTML += novoItem;

        input.value = '';
        input.focus();
    }
}

function marcarTarefa(id){
    item = document.getElementById(id);
    classe = item.getAttribute('class');

    if(classe == 'item'){
        item.classList.add('clicado');

        icone = document.getElementById('icone_'+id);
        icone.classList.remove('mdi-circle-outline');
        icone.classList.add('mdi-check-circle');

        item.parentNode.appendChild(item);
    } else {
        item.classList.remove('clicado');

        icone = document.getElementById('icone_'+id);
        icone.classList.add('mdi-circle-outline');
        icone.classList.remove('mdi-check-circle');
    }
}

function deletar(id) {
    tarefa = document.getElementById(id);
    tarefa.remove();
}

