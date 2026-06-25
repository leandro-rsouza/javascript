ano = new Date().getFullYear();

for(i = ano; i >= 1900; i--){
    sel = document.getElementById('ano');
    sel.innerHTML += "<option value='" + i + "'>" + i + "</option>";
}