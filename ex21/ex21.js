let registroVendas = [
    { vendedor: "Carlos", valor: 150.00 },
    { vendedor: "Ana", valor: 300.00 },
    { vendedor: "Carlos", valor: 250.00 },
    { vendedor: "Beatriz", valor: 100.00 },
    { vendedor: "Ana", valor: 50.00 }
];

function sumarizarVendasPorVendedor(vendas) {
    let resumo = {};
    for (let venda of vendas) {
        if (resumo[venda.vendedor]) {
            resumo[venda.vendedor] += venda.valor;
        } else {
            resumo[venda.vendedor] = venda.valor;
        }
    }
    return resumo;
}

console.log(sumarizarVendasPorVendedor(registroVendas));