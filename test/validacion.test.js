
import { describe, expect, test } from 'vitest'
import { validarPassword } from './validacion'

describe('Validacion contraseña', () => {

    test('Debe tener una longitud mínima de 8 caracteres.', () => {

        //const { valido, errores } = validarPassword("123")
        //const { valido, errores } = validarPassword("12367890")

        //    expect(errores).toContain("Demasiado corta")
        //  expect(valido).toBe(true)

    })

    test('Debe contener, al menos, un número.', () => {

        //const { valido, errores } = validarPassword("1234567890")
        //const { valido, errores } = validarPassword("12367890a")

        //  expect(errores).toContain('Falta un número')
        // expect(valido).toBe(true)
    })

    test('Debe contener, al menos, una letra mayúscula.', () => {

        // const { valido, errores } = validarPassword("12367890a")
        const { valido, errores } = validarPassword("12367890aA")
        // expect(errores).toContain('Falta una mayúscula')
        expect(valido).toBe(true)
    })

})

