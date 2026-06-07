let M = [
    [1, -2, 3, -4, 5, -6, 7, -8],
    [9, 10, -11, 12, 13, 14, -15, 16],
    [-1, -2, -3, 0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9, 10, 11, 12],
    [-5, -10, -15, -20, -25, -30, -35, -40],
    [0, 1, 2, 3, 4, 5, 6, -7]
];

let C = [];

for (let i = 0; i < M.length; i++) {
    let contadorNegativos = 0;
    for (let j = 0; j < M[i].length; j++) {
        if (M[i][j] < 0) {
            contadorNegativos++;
        }
    }
    C.push(contadorNegativos);
}

console.log("Quantidade de negativos por linha (Vetor C):", C);