"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(() => {
    const nombreCompleto = (nombre, apellido) => {
        return `${nombre} ${apellido || "No tiene apellido"}`;
    };
    let noName;
    const nombre = nombreCompleto("Tony");
    console.log(nombre);
})();
//# sourceMappingURL=args-optional.js.map