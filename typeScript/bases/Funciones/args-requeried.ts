(() =>{
    const nombreCompleto = (nombre: string, apellido: string): string => {
        return `${nombre} ${apellido}`;
    }

    const nombre = nombreCompleto('Tony', 'Stark');

    console.log(nombre);
})()