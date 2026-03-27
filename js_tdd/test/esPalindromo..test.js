const { pal } = require("../src/palindromo");


test('race car debe regresar verdadero',()=>{
     expect(pal('race car')).toBe(true);

});

test('no es un palindromo debe regresar falso',()=>{
     expect(pal('no es un palindromo')).toBe(false);

});

test('A man,a plan, a canal, Panama debe regresar verdadero',()=>{
     expect(pal('"A man, a plan, a canal,Panama')).toBe(true);

})
test('never odd or even debe regresar verdadero',()=>{
     expect(pal('never odd or even')).toBe(true);

})
test('nope debe regresar falso',()=>{
     expect(pal('nope')).toBe(false);

})
test('almostomla',()=>{
     expect(pal('almostomla')).toBe(false);

})