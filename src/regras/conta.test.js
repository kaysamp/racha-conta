
import { calcularGorjeta,
  paraCentavos,
  formatarReais,
  lerValor,
  lerPessoas,
  somarItens,
    dividirConta,
formatarDataHora }
from './conta.js';

//calcularGorjeta
test.each([
    [18750, 10, 1875],
    [3330, 15, 500],
    [18755, 10, 1876],
    [8000, 0, 0]
])("calcularGorjeta(%i, %i) dá %i", (subtotal, percentual, esperado) => {
    expect(calcularGorjeta(subtotal, percentual)).toBe(esperado);
});

 test("sem o percentual, a gorjeta é de 10%", () => {
    expect(calcularGorjeta(18750)).toBe(1875);
 })

 //lerValor
 test.each([
  ['187,50', 18750],
  ['R$ 187,50', 18750],
  ['R$187,50', 18750],
  ['  187,5 ', 18750],
  ['187.50', 18750],
  ['187', 18700],
])('lerValor("%s") dá %i', (texto, esperado) => {
  expect(lerValor(texto)).toBe(esperado);
});

//lerPessoas
test.each([
  ['4', 4],
  [' 4 ', 4],
  ['1', 1],
  ['50', 50],
])('lerPessoas("%s") dá %i', (texto, esperado) => {
  expect(lerPessoas(texto)).toBe(esperado);
});

test.each(['', '0', '51', '2,5', '-3', 'três'])('lerPessoas("%s") dá null', (texto) => {
  expect(lerPessoas(texto)).toBe(null);
});

//somarItens
test('somarItens soma a conta de exemplo em centavos', () => {
  const itens = [
    { descricao: 'Pizza grande marguerita', quantidade: 1, preco: 72.9 },
    { descricao: 'Pizza grande calabresa', quantidade: 1, preco: 68.9 },
    { descricao: 'Refrigerante 2 litros', quantidade: 2, preco: 14.5 },
    { descricao: 'Petit gâteau', quantidade: 1, preco: 16.7 },
  ];
  expect(somarItens(itens)).toBe(18750);
});

test('somarItens de uma lista vazia dá 0', () => {
  expect(somarItens([])).toBe(0);
});

//lervalor
test.each([
  '',
  'abc',
  '0',
  '0,00',
  '-10',
  '187,505',
])('lerValor("%s") dá null', (texto) => {
  expect(lerValor(texto)).toBe(null);
});

test.each([
    [10000, 3, [3334,3333,3333]],
    [20625, 4, [5157,5156,5156,5156]],
    [11000,	3,	[3667,3667,3666]],
    [9000, 1, [9000]],
    [2, 3, [1,1,0]]
    ])('Dividir %i centavos entre %i pessoas dá %j', (total, pessoas, esperado)=>
        expect(dividirConta(total, pessoas)).toEqual(esperado)
    )

    test('formatarDataHora mostra dia, mês, ano, hora e minuto', () => {
  const data = new Date(2026, 9, 28, 19, 42);
  expect(formatarDataHora(data)).toBe('28/10/2026 19:42');
});

test('formatarDataHora põe zero à esquerda', () => {
  const data = new Date(2026, 2, 5, 9, 7);
  expect(formatarDataHora(data)).toBe('05/03/2026 09:07');
});
    
