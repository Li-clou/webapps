const { esPar } = require('../src/esPar')

test('2 es Par', () => {
    expect(esPar(2)).toBe(true);
});

test('3 no es Par', () => {
    expect(esPar(3)).toBe(false);
});

test('0 no es Par ni impar', () => {
    expect(esPar(0)).toBe(false);
});

test('-2 no es Par ni impar', () => {
    expect(esPar(-2)).toBe(false);
});

test('y no es Par ni impar', () => {
    expect(esPar('y')).toBe(false);
});