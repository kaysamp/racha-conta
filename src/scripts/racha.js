import fs from "node:fs";
import pc from "picocolors";
import {
  calcularGorjeta,
  formatarReais,
  lerValor,
  lerPessoas,
  somarItens,
  dividirConta,
  formatarDataHora,
  montarRecibo
} from "../regras/conta.js";

const texto = fs.readFileSync("src/data/conta.json", "utf-8");
const conta = JSON.parse(texto);
const dados = conta; 
let subtotalCentavos = somarItens(conta.itens);
let totalCentavos = subtotalCentavos + calcularGorjeta(subtotalCentavos, conta.gorjeta);
const unidades_pedidas = conta.itens.reduce(
  (total, item) => total + item.quantidade,
  0,
);
const caros = conta.itens.filter((item) => item.preco > 50);

//subtotal em centavos

if (process.argv[2]) {
  subtotalCentavos = lerValor(process.argv[2]);
}

if (subtotalCentavos === null) {
  console.log(
    `Valor inválido: "${process.argv[2]}". Digite um valor no formato "R$ 187,50" ou "187,50"`,
  );
}

//total por pessoa

let pessoas = conta.pessoas;
const partes = dividirConta(totalCentavos, pessoas);
if (process.argv[3]) {
  pessoas = lerPessoas(process.argv[3]);
}
if (pessoas === null) {
  console.log(
    pc.red(
      `Número de pessoas inválido:"${process.argv[3]}". digite um número inteiro entre 1 e 50`,
    ),
  );
} else {
  // contas
   {
  const recibo = montarRecibo({
    restaurante: conta.restaurante,
    subtotal: subtotalCentavos,
    percentual: conta.gorjeta,
    pessoas: pessoas,
    data: new Date(),
  });
  console.log(pc.bold('Racha-conta'));
  console.log(recibo);
}
  for (let i = 0; i < partes.length; i++) {
    console.log(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
  }
}
  const linhas = []; 
  linhas.push(dados.restaurante);
  linhas.push(formatarDataHora(dados.data));
  linhas.push(`Subtotal: ${formatarReais(dados.subtotal)}`);
  linhas.push(`Gorjeta (${dados.percentual}%): ${formatarReais(gorjeta)}`);
  linhas.push(`Total: ${formatarReais(total)}`);
  for (let i = 0; i < partes.length; i++) {
    linhas.push(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
  }
