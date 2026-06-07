let dados = {
    id: 101,
    nome: "Automação",
    tags: ["javascript", "node", "programacao"],
    ativo: true,
    pontuacoes: [85, 90, 95],
    versao: "1.0.0"
};

function filtrarPropriedadesArray(objetoOrigem) {
    let novoObjeto = {};
    for (let chave in objetoOrigem) {
        if (Array.isArray(objetoOrigem[chave])) {
            novoObjeto[chave] = objetoOrigem[chave];
        }
    }
    return novoObjeto;
}

console.log(filtrarPropriedadesArray(dados));