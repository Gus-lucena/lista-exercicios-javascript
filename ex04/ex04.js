let opcaoSelecionada = 2;

console.log("--- MENU INTERATIVO ---");
console.log("1. Visualizar Perfil");
console.log("2. Modificar Configurações");
console.log("3. Sair do Sistema");

switch (opcaoSelecionada) {
    case 1:
        
        console.log("Executando: Visualizar Perfil...");
        
        break;
    
    case 2:
        
        console.log("Executando: Modificar Configurações...");
        
        break;
    
    case 3:
        
        console.log("Executando: Saindo do sistema. Até mais!");
        
        break;
    
    default:
        
        console.log("Erro: Opção inválida! Escolha um número de 1 a 3.");
        
        break;
}