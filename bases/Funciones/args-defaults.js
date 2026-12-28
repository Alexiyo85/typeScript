"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(() => {
    const nombreCompleto = (nombre, apellido, upper = false) => {
        if (upper) {
            return `${nombre} ${apellido || "No tiene apellido"}`.toUpperCase();
        }
        else {
            return `${nombre} ${apellido || "No tiene apellido"}`;
        }
    };
    const name = nombreCompleto("Tony", "Stark");
    console.log(name);
})();
//# sourceMappingURL=args-defaults.js.map