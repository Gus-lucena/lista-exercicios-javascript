let tabelaFuncionarios = [
    { matricula: 101, nome: "Gustavo Lucena", salarioBruto: 4500.00 },
    { matricula: 102, nome: "Vitória Fontes", salarioBruto: 3200.00 },
    { matricula: 103, nome: "Arthur Star", salarioBruto: 6000.00 }
];

for (let funcionario of tabelaFuncionarios) {
    let deducaoInss = funcionario.salarioBruto * 0.12;
    let salarioLiquido = funcionario.salarioBruto - deducaoInss;

    console.log("=========================================");
    console.log("• Matrícula: " + funcionario.matricula);
    console.log("• Nome: " + funcionario.nome);
    console.log("• Salário bruto: R$ " + funcionario.salarioBruto.toFixed(2));
    console.log("• Dedução INSS: R$ " + deducaoInss.toFixed(2));
    console.log("• Salário líquido: R$ " + salarioLiquido.toFixed(2));
    console.log("=========================================\n");
}