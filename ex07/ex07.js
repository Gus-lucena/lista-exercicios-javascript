let entradasUsuario = [4.5, 7.2, 8.0, 2.3, 0];

let somaTotal = 0;

let contadorItens = 0;

let indiceAtual = 0;


while (entradasUsuario[indiceAtual] !== 0) {
    
    somaTotal += entradasUsuario[indiceAtual];
    
    contadorItens++;
    
    indiceAtual++;
}

if (contadorItens > 0) {
    
    let mediaFinal = somaTotal / contadorItens;
    
    console.log("A média aritmética dos números informados é: " + mediaFinal.toFixed(2));
} else {
    
    console.log("Nenhum número decimal válido foi inserido para o cálculo.");
}