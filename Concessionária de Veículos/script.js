let valorCarro = Number(prompt("Digite o valor do carro:"));
let formaPagamento = prompt("Escolha a forma de pagamento: 1-PIX, 2-Cartão de Crédito, 3-Financiamento");
let valorFinal = 0;
let parcelas = 0;

if (formaPagamento === "1") {
    valorFinal = valorCarro * 0.85; // 15% de desconto
    alert("Pagamento via PIX.");
} else if (formaPagamento === "2") {
    valorFinal = valorCarro * 1.05; // 5% de juros
    parcelas = valorFinal / 24;
    alert("Parcelado em até 24x no Cartão.");
} else if (formaPagamento === "3") {
    valorFinal = valorCarro * 1.20;  //20% de juros
    parcelas = valorFinal / 48;
    alert("Financiado em até 48x.");
}

alert("Valor Final: R$ " + valorFinal.toFixed(2));
if (parcelas > 0) {
    alert("Valor da parcela: R$ " + parcelas.toFixed(2));
}