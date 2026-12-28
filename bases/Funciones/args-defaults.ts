(() => {
    const nombreCompleto = (nombre: string, apellido?: string, upper: boolean = false) => {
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
