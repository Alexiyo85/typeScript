"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(() => {
    const fullName = (primerNombre, ...rest) => {
        return `${primerNombre} ${rest.join(" ")}`;
    };
    const superman = fullName("ClarK", "Joseph", "Superman");
    console.log({ superman });
})();
//# sourceMappingURL=args-rests.js.map