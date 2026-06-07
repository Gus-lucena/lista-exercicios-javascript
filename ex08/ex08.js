let numeroAlvo = 5;
let resultadoFatorial = 1;

for (let i = numeroAlvo; i > 1; i--) {
    resultadoFatorial = resultadoFatorial * i;
}

console.log("O fatorial do número " + numeroAlvo + " é igual a: " + resultadoFatorial);