import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validador personalizado para campos de tipo datetime-local.
 * Verifica si el valor proporcionado es una fecha y hora válidas.
 * @returns ValidatorFn
 */
export function dateTimeValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    // Obtiene el valor del control del formulario.
    const value = control.value;

    // Si no hay valor, no se aplica la validación (se encarga el validador 'required').
    if (!value) {
      return null;
    }

    // Intenta crear un objeto Date a partir del valor.
    const date = new Date(value);

    // `new Date()` devuelve 'Invalid Date' si el string no es un formato reconocido.
    // El valor de tiempo de una fecha inválida es NaN (Not a Number).
    const isInvalid = isNaN(date.getTime());

    // Si la fecha es inválida, devuelve un objeto de error.
    // Si es válida, devuelve null.
    return isInvalid ? { 'invalidDateTime': true } : null;
  };
}
