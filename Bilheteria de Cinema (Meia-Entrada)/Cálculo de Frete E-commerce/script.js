let valorCompra = Number(prompt("Valor da compra:"));
let regiao = prompt("Região: 1-Sul, 2-Sudeste, 3-Outras");
let frete = 0;

if (valorCompra > 250) {
    frete = 0;
} else if (regiao === "1") {
    frete = 20;
} else if (regiao === "2") {
    frete = 10;
} else {
    frete = 30;
}

let totalGeral = valorCompra + frete;
alert("Total a pagar (Compra + Frete): R$ " + totalGeral.toFixed(2));