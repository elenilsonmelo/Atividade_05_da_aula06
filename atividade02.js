let produtos = ["Monitor", "Mouse", "Teclado", "Webcam"]; // Nomes
let estoque = [4, 12, 7, 2]; // Quantidades correspondentes
console.log("=== Lista inicial ==="); // Título do relatório
for (let i = 0; i < produtos.length; i++) { // Percorre os índices
 console.log(i, produtos[i], estoque[i]); // Mostra cada par
} // Encerra o laço

function cadastrar(nome, quantidade) { // Recebe os dados
 if (!produtos.includes(nome) && // Exige nome novo
 Number.isInteger(quantidade) && quantidade >= 0) { // Valida
 produtos.push(nome); // Adiciona o nome ao final
 estoque.push(quantidade); // Adiciona a quantidade ao final
 console.log("Cadastrado:", nome); // Confirma inclusão
 } else { // Trata cadastro inválido
 console.log("Cadastro recusado:", nome); // Exibe aviso
 } // Encerra a decisão
} // Encerra a função
cadastrar("Headset", 9); // Inclui um produto novo
cadastrar("Mouse", 5); // Testa um nome repetido

function atualizar(nome, quantidade) { // Recebe os novos dados
 const indice = produtos.indexOf(nome); // Busca a posição
 if (indice !== -1) { // Confirma que encontrou o nome
 estoque[indice] = quantidade; // Atualiza a quantidade
 console.log("Atualizado:", nome, quantidade); // Confirma
 } else { // Trata nome inexistente
 console.log("Item não encontrado:", nome); // Avisa
 } // Encerra a condição
} // Encerra a função
atualizar("Teclado", 10); // Troca 7 por 10
atualizar("Impressora", 3); // Testa busca inexistente

const ultimo = produtos.pop(); // Retira o último nome
estoque.pop(); // Retira a quantidade correspondente
console.log("Último retirado:", ultimo); // Mostra Headset
const primeiro = produtos.shift(); // Retira o primeiro nome
estoque.shift(); // Retira a primeira quantidade
console.log("Primeiro retirado:", primeiro); // Mostra Monitor
const posicao = produtos.indexOf("Webcam"); // Localiza Webcam
if (posicao !== -1) { // Confirma que existe
 produtos.splice(posicao, 1); // Remove o nome
 estoque.splice(posicao, 1); // Remove a quantidade
 console.log("Removido: Webcam"); // Confirma remoção
} // Encerra a condição

cadastrar("Monitor", 4); // Reinsere Monitor
cadastrar("Headset", 9); // Reinsere Headset

function classificar(qtd) { // Recebe a quantidade
 if (qtd < 5) { // Menos de cinco unidades
 return "Repor"; // Retorna a classificação
 } else if (qtd <= 10) { // Entre cinco e dez
 return "Atenção"; // Retorna a classificação
 } else { // Acima de dez unidades
 return "Normal"; // Retorna a classificação
 } // Encerra a decisão
} // Encerra a função
let reposicoes = 0; // Inicia o contador
console.log("=== Relatório final ==="); // Exibe o título
for (let i = 0; i < produtos.length; i++) { // Percorre produtos
 const status = classificar(estoque[i]); // Classifica o item
 console.log(produtos[i], estoque[i], status); // Exibe dados
 if (estoque[i] < 5) { // Verifica necessidade de reposição
 reposicoes++; // Soma um ao contador
 } // Encerra a condição
} // Encerra o laço
console.log("Produtos a repor:", reposicoes); // Exibe contador

let total = 0; // Inicia o acumulador
for (let i = 0; i < estoque.length; i++) { // Percorre quantidades
 total += estoque[i]; // Soma a quantidade atual
} // Encerra o laço
console.log("Total:", total); // Exibe a soma
if (estoque.length > 0) { // Evita cálculos com lista vazia
 const media = total / estoque.length; // Calcula a média
 console.log("Média:", media.toFixed(2)); // Mostra duas casas
 console.log("Maior:", Math.max(...estoque)); // Maior valor
 console.log("Menor:", Math.min(...estoque)); // Menor valor
} else { // Trata estoque vazio
 console.log("Sem produtos para analisar."); // Exibe aviso
} // Encerra a condição

const nomesOrdenados = []; // Cria o terceiro array vazio
for (let i = 0; i < produtos.length; i++) { // Percorre nomes
 nomesOrdenados.push(produtos[i]); // Copia cada nome
} // Encerra o laço
nomesOrdenados.sort(); // Ordena apenas a cópia
console.log("Ordem alfabética:", nomesOrdenados.join(", ")); 

let opcao = 2; // Define a opção a testar
switch (opcao) { // Escolhe o que mostrar
 case 1: // Total de unidades
 console.log("Unidades:", total); // Mostra 35
 break; // Encerra esta opção
 case 2: // Quantidade de produtos
 console.log("Produtos:", produtos.length); // Mostra 4
 break; // Encerra esta opção
 default: // Qualquer outra opção
 console.log("Opção inválida"); // Exibe aviso
} // Encerra o menu

const aviso = reposicoes > 0 ? "Reposição pendente" : "Sem reposição"; // Decide
console.log(aviso); // Exibe a mensagem

console.log("=== Testes de limites ==="); // Identifica os testes
const limites = [4, 5, 10, 11]; // Valores de fronteira
for (let i = 0; i < limites.length; i++) { // Percorre os valores
 console.log(limites[i], classificar(limites[i])); // Classifica
} // Encerra o laço

cadastrar("Adaptador", -2); // Deve recusar quantidade negativa
cadastrar("Cabo", 0); // Deve aceitar nome novo com zero unidades
console.log(produtos.length); // Mostra cinco produtos após o teste

