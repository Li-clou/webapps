import { describe,test,it,expect } from "vitest";

const { suma} = require("../src/esSuma");

test('2+2 es 4', () => {
    expect(suma(2,2)).toBe(true);
});