(() => {
    const añadirNumero = (a: number, b: number): number => a + b;
    const greet = (name: string): string => `Hola, ${name}!`;
    const saveTheWorld = () => `El mundo está salvado!`;

    let myFunction :Function;

    // myFunction = 10;
    // console.log(myFunction);

    myFunction = añadirNumero;
    console.log(myFunction(1, 2));

    myFunction = greet;
    console.log(myFunction("Tony"));
    
    myFunction = saveTheWorld;
    console.log(myFunction());
})();
