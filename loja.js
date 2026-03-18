"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let carrinho = [];
function adicionarCarrinho(produto, quantidade = 1) {
    if (produto.estoque === 0) {
        console.log("Erro");
        return;
    }
    const item = {
        produto: produto,
        quantidade: quantidade
    };
    carrinho.push(item);
    console.log(`✅ ${produto.nome} adicionado ao carrinho (${quantidade}x)`);
}
function calcularTotal() {
    let total = 0;
    for (let item of carrinho) {
        let precoFinal = item.produto.preco;
        if (item.produto.desconto) {
            precoFinal -= item.produto.desconto;
        }
        total += precoFinal * item.quantidade;
    }
    return total;
}
const produto1 = {
    id: 1,
    nome: "Monitor 4K",
    preco: 2000,
    categoria: "Eletrônicos",
    estoque: 5
};
const produto2 = {
    id: 2,
    nome: "Livro Clean Code",
    preco: 100,
    categoria: "Livros",
    estoque: 10,
    desconto: 15
};
const produto3 = {
    id: 3,
    nome: "Teclado Mecânico",
    preco: 500,
    categoria: "Eletrônicos",
    estoque: 0
};
adicionarCarrinho(produto1, 1);
adicionarCarrinho(produto2);
adicionarCarrinho(produto3); // erro esperado
console.log("Total:", calcularTotal());
