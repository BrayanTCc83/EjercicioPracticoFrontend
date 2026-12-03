export interface ValidateAliasResult {
    normalizedAlias: string
    error: string | null
};

export const ERRORS: Record<string, string> = {
    REQUIRED_ALIAS: 'El alias es obligatorio.',
    INVALID_LENGHT: 'El alias debe tener entre 3 y 20 caracteres.',
    SPECIAL_CHARS: 'El alias contiene caracteres especiales no permitidos.',
};

export const validateAlias = (alias: string, validateLenght: boolean = true): ValidateAliasResult => {
    const trimmedAlias = alias.trim();
    let error: string | null = null;

    try {
        if(validateLenght) {
            if (!trimmedAlias) {
                throw ERRORS.REQUIRED_ALIAS;
            }
            if (trimmedAlias.length < 3 || trimmedAlias.length > 20) {
                throw ERRORS.INVALID_LENGHT;
            }
        }

        if (trimmedAlias.length && !/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ0-9_ ]+$/.test(trimmedAlias)) {
            throw ERRORS.SPECIAL_CHARS;
        }
    } catch(_error) {
        error = _error as string;
    }

    return {
        normalizedAlias: trimmedAlias,
        error,
    };
};