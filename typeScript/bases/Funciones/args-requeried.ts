(() =>{
    const nombreCompleto = (nombre: string, apellido: string): string => {
        return `${nombre} ${apellido}`;
    }

    let noName: string;
    const nombre = nombreCompleto('Tony', 'Stark');

    console.log(nombre);
})()