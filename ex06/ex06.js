let ladoA = 5;
let ladoB = 5;
let ladoC = 8;

if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
    
    if (ladoA === ladoB && ladoB === ladoC) {
        
        console.log("Os lados formam um Triângulo Equilátero.");

    } else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
        
        console.log("Os lados formam um Triângulo Isósceles.");
    } else {
        
        console.log("Os lados formam um Triângulo Escaleno.");
    }
} else {
    
    console.log("Os valores fornecidos não podem formar um triângulo.");
}