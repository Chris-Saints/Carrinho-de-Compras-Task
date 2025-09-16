function modificarConteudo() {
    let paragrafo = document.getElementById('meuParagrafo');

    paragrafo.textContent = 'Texto modificado!';

}

let valor1 = 3;
let valor2 = 4;
let resultado = 0;
resultado = valor1 + valor2;
console.log(`O valor de ${valor1} + ${valor2} = ${resultado}.`)

let frase = 'O meu pau tem ; 32 KM.';
let sujeito = frase.split(';')[0];
let tamanho = frase.split(';')[1];

console.log(sujeito);
console.log(tamanho);

let numeros = '5, 6, 7, 8, 9';
let separados = numeros.split(',');

console.log(separados);