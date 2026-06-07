let vetorNomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo", "Fernanda", "Gabriel"];

console.log("--- LISTAGEM DE NOMES (ORDEM INVERSA) ---");

for (let i = vetorNomes.length - 1; i >= 0; i--) {
    console.log("Nome inserido na posição " + i + ": " + vetorNomes[i]);
}