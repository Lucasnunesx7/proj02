let idade = Number(prompt("Sua idade:"));
let estudante = prompt("É estudante? (sim/não)");
   if (idade < 12 || idade > 60 || estudante === "sim" || estudante === "Sim") { console.log("Valor do ingresso: R$ 20.00");
} else {
alert("Valor do ingresso: R$ 40.00");
}  