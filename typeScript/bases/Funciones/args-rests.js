"use strict";
(() => {
    const fullName = (primerNombre, ...rest) => {
        return `${primerNombre} ${rest.join(" ")}`;
    };
    const superman = fullName("ClarK", "Joseph", "Superman");
    console.log({ superman });
})();
//# sourceMappingURL=args-rests.js.map