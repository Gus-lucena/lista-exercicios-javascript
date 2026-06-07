let matrizIdentidade = [];
let tamanho = 7;

for (let i = 0; i < tamanho; i++) {
    let linha = [];

    for (let j = 0; j < tamanho; j++) {
        if (i === j) {
            linha.push(1);
        } else {
            linha.push(0);
        }
    }
    matrizIdentidade.push(linha);
}

console.log("--- MATRIZ IDENTIDADE 7x7 ---");
for (let i = 0; i < tamanho; i++) {
    console.log(matrizIdentidade[i].join(" "));
}