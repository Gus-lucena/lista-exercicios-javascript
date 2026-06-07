let obj1 = { nome: "Arthur", classe: "Guerreiro", nivel: 10 };
let obj2 = { classe: "Mago", guilda: "Camelot" };

function combinarObjetos(o1, o2) {
    return { ...o1, ...o2 };
}

console.log(combinarObjetos(obj1, obj2));