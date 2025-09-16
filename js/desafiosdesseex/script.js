function capturarValores() {
    let nome = document.getElementById('campoNome').value;
    let idade = document.getElementById('campoIdade').value;
    let mostraNome = document.getElementById('mostraNome');

    mostraNome.innerHTML = `<div id='mostraNome'><span>Seu nome é ${nome} e você tem ${idade} anos.</span></div>`;
}