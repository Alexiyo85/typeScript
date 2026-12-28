"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(() => {
    const añadirNumero = (a, b) => a + b;
    const greet = (name) => `Hola, ${name}!`;
    const saveTheWorld = () => `El mundo está salvado!`;
    let myFunction;
    // myFunction = 10;
    // console.log(myFunction);
    myFunction = añadirNumero;
    console.log(myFunction(1, 2));
    myFunction = greet;
    console.log(myFunction("Tony"));
    myFunction = saveTheWorld;
    console.log(myFunction());
})();
//# sourceMappingURL=fuction-type.js.map