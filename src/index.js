const pontosBase = 90;
const pontosPorInimigos = 5;
const pontosPorMorte = 10;

let inimigosMortos = 1;
let mortes = 2;

const pontosGanhosPorAbates = pontosPorInimigos * inimigosMortos;
const pontosPerdidosPorMortes = pontosPorMorte * mortes;

let pontuacaoFinal = pontosBase + pontosGanhosPorAbates - pontosPerdidosPorMortes;

pontuacaoFinal = pontuacaoFinal < 0 ? 0 : pontuacaoFinal;

pontuacaoFinal >= 100 && mortes <= 3 ? console.log("Parabéns! Boa sorte na próxima partida") : console.log("Resetando partida...");

console.log("========== Resumo da Partida ==========");
console.log(`Pontuação inicial ${pontosBase} - Pontuação final ${pontuacaoFinal}`);
console.log(`Pontos ganhos na partida: ${pontosGanhosPorAbates}`);
console.log(`Pontos perdidos na partida: ${pontosPerdidosPorMortes}`);