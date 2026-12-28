(() => {
    const fullName = (primerNombre: string, ...rest: string[]) => {
        return `${primerNombre} ${rest.join(" ")}`;
    };

    const superman = fullName("ClarK", "Joseph", "Superman");

    console.log({ superman });
})();