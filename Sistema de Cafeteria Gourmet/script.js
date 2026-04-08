let valorPedido = Number(prompt("Digite o valor do pedido:"));

if (valorPedido > 50) {
    let temCartao = prompt("Tem cartão fidelidade? (sim/não)");
   
    if (temCartao === "sim" || temCartao === "Sim" || temCartao === "SIM") {
        let desconto = valorPedido * 0.10;
        let total = valorPedido - desconto;
        alert("Total com desconto: R$ " + total.toFixed(2));
    } else {
        alert("Total: R$ " + valorPedido.toFixed(2) + ". Você ganhou um Cookie de brinde!");
    }
} else {
    alert("Total: R$ " + valorPedido.toFixed(2));
}