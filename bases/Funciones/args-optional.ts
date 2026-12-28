(() => {
  const nombreCompleto = (nombre: string, apellido?: string): string => {
    return `${nombre} ${apellido || "No tiene apellido"}`;
  };

  let noName: string;
  const nombre = nombreCompleto("Tony");

  console.log(nombre);
})();
