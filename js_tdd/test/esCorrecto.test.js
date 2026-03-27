const { sumas } = require('../src/sumas')

test('2 + 2 = 4', () => {
    expect(sumas(2, 2, '+')).toBe(4);
});

test('2 - 2 = 0', () => {
    expect(sumas(2, 2, '-')).toBe(0);
});

test('2 * 4 = 8', () => {
    expect(sumas(2, 4, '*')).toBe(8);
});

test('4 / 4 = 1', () => {
    expect(sumas(4, 4, '/')).toBe(1);
});
