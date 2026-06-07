let dadosPesquisa = [
    { salario: 1200.00, filhos: 2 },
    { salario: 300.00, filhos: 3 },
    { salario: 2500.00, filhos: 1 },
    { salario: 350.00, filhos: 4 },
    { salario: 4100.00, filhos: 0 }
];

function analisarDadosPrefeitura(habitantes) {
    let totalSalarios = 0;
    let totalFilhos = 0;
    let maiorSalario = 0;
    let pessoasSalarioAte350 = 0;

    for (let habitante of habitantes) {
        totalSalarios += habitante.salario;
        totalFilhos += habitante.filhos;

        if (habitante.salario > maiorSalario) {
            maiorSalario = habitante.salario;
        }

        if (habitante.salario <= 350.00) {
            pessoasSalarioAte350++;
        }
    }

    let mediaSalario = totalSalarios / habitantes.length;
    let mediaFilhos = totalFilhos / habitantes.length;
    let percentualBaixaRenda = (pessoasSalarioAte350 / habitantes.length) * 100;

    return {
        mediaSalario: "R$ " + mediaSalario.toFixed(2),
        mediaFilhos: mediaFilhos.toFixed(1),
        maiorSalario: "R$ " + maiorSalario.toFixed(2),
        percentualSalarioAte350: percentualBaixaRenda.toFixed(2) + "%"
    };
}

console.log(analizarDadosPrefeitura(dadosPesquisa));