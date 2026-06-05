

export const validarPassword = (password) => {
    const errores = [];
    
    const regexContieneNumero = /\d/;
    const regexContieneMayuscula = /[A-Z]/;

    
    if (password.length < 8) {
        errores.push('Contraseña corta')
    }

    if (!regexContieneNumero.test(password)) {
        errores.push('Falta un numero')
    }

    if (!regexContieneMayuscula.test(password)) {
        errores.push('Falta una mayuscula')
    }

    return {
        valido: errores.length === 0,
        errores: errores
    }}
