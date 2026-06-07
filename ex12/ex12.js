function calcularPesoIdeal(alt, sexo) {
    let pesoIdeal = 0;

    if (sexo.toLowerCase() === "masculino" || sexo.toLowerCase() === "homem") {
        pesoIdeal = 72.7 * alt - 58;
    } else if (sexo.toLowerCase() === "feminino" || sexo.toLowerCase() === "mulher") {
        pesoIdeal = 62.1 * alt - 44.7;
    } else {
        return "Erro: Sexo inválido. Use 'homem' ou 'mulher'.";
    }

    return pesoIdeal.toFixed(2) + " kg";
}

console.log("Peso ideal estimado: " + calcularPesoIdeal(1.75, "homem"));
console.log("Peso ideal estimado: " + calcularPesoIdeal(1.60, "mulher"));