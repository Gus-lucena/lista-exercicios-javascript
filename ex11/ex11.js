let nomes = ["Lucas", "Mariana", "Pedro", "Beatriz", "João", "Ana", "Carlos", "Julia", "Gabriel"];
let idades = [20, 15, 17, 25, 12, 30, 14, 19, 8];

console.log("--- LISTAGEM DE PESSOAS MENORES DE IDADE ---");

for (let i = 0; i < nomes.length; i++) {
    if (idades[i] < 18) {
        console.log("Nome: " + nomes[i] + " | Idade: " + idades[i] + " anos");
    }
}