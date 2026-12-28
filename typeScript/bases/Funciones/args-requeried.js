"use strict";
(() => {
    const nombreCompleto = (nombre, apellido) => {
        return `${nombre} ${apellido}`;
    };
    const nombre = nombreCompleto('Tony', 'Stark');
    console.log(nombre);
})();
