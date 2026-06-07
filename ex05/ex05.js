let peso = 78;
let altura = 1.75;


let imc = peso / (altura * altura);


console.log("Seu IMC atual é: " + imc.toFixed(2));

if (imc < 18.5) {
    
    console.log("Classificação: Baixo peso");

} else if (imc < 25.0) {
    
    console.log("Classificação: Peso normal");

} else if (imc < 30.0) {
    
    console.log("Classificação: Sobrepeso");
} else {
    
    console.log("Classificação: Obesidade");
}