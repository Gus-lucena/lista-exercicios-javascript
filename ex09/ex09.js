let limiteTermos = 10;
let serieFibonacci = [0, 1];

for (let i = 2; i < limiteTermos; i++) {
    let proximoValor = serieFibonacci[i - 1] + serieFibonacci[i - 2];
    serieFibonacci.push(proximoValor);
}

console.log("Os 10 primeiros números de Fibonacci são: " + serieFibonacci.join(", "));