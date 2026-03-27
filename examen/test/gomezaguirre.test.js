

const { calcularCobro} =require("../sources/gomezaguirre.js");

test('debe dar 0', () => {
    expect(calcularCobro(0)).toBe(0);
});


test('2 debe de dar 60', () => {
    expect(calcularCobro(2)).toBe(60);
});

test('4 horas son 100 pesos', () => {
    expect(calcularCobro(4)).toBe(100);
});

test('6 horas son 120 pesos', () => {
    expect(calcularCobro(6)).toBe(120);
});

test('Horas negativas es Error', () => {
    expect(calcularCobro(-3)).toBe("Error eso no se vale");
});




bb  