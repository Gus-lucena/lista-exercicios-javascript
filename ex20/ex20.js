let listaPalavras = ["banana", "maça", "laranja", "banana", "tangerina", "maça", "banana"];

function contarFrequenciaStrings(arrayStrings) {
    let resultado = {};
    for (let string of arrayStrings) {
        if (resultado[string]) {
            resultado[string]++;
        } else {
            resultado[string] = 1;
        }
    }
    return resultado;
}

console.log(contarFrequenciaStrings(listaPalavras));