console.log("JavaScript do Entre Cafés está funcionando!");

const nomeEmpresa = "Entre Cafés";
let anoFundacao = 2026;
let anoAtual = new Date().getFullYear();
let descontoPix = true;

console.log("Nome:", nomeEmpresa);
console.log("Tipo do nome:", typeof nomeEmpresa);

let anosMercado = anoAtual - anoFundacao;
console.log("Anos de funcionamento:", anosMercado);

const cappuccino = 10;
const bolo = 9;
const brownie = 8;
const cafe = 6;
const chocolateQuente = 12;
const milkShake = 14;

console.log("Preço do cappuccino:", cappuccino);
console.log("Preço do bolo:", bolo);
console.log("Preço do brownie:", brownie);
console.log("Preço do café:", cafe);
console.log("Preço do chocolate quente:", chocolateQuente);
console.log("Preço do milk-shake:", milkShake);

let valorPedido = cappuccino;
let precoPix = descontoPix
    ? valorPedido - (valorPedido * 0.10)
    : valorPedido;

console.log("Valor do pedido:", valorPedido);
console.log("Preço com desconto no Pix:", precoPix);

let clienteVip = false;
let ganhaBrinde = valorPedido >= 30 || clienteVip;

console.log("Cliente ganha brinde:", ganhaBrinde);

let hora = new Date().getHours();
let saudacao;

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log(saudacao);

if (hora >= 9 && hora < 18) {
    console.log("A cafeteria está ABERTA!");
} else {
    console.log("A cafeteria está FECHADA!");
}

let diaSemana = new Date().getDay();
let promocao;

switch (diaSemana) {
    case 1:
        promocao = "Segunda: desconto nos cafés.";
        break;

    case 3:
        promocao = "Quarta: promoção nos bolos.";
        break;

    case 5:
        promocao = "Sexta: promoção nos brownies.";
        break;

    default:
        promocao = "Venha conhecer nosso cardápio!";
}

console.log("Promoção:", promocao);

alert(
    saudacao + "! Bem-vindo ao " + nomeEmpresa + ". " + promocao
);