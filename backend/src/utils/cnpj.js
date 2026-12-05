export function validarCnpj(valor) {
    const cnpj = String(valor || '')
        .replace(/[.\-/\s]/g, '')
        .toUpperCase();

    if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(cnpj)) {
        return false;
    }

    if (/^(\d)\1{13}$/.test(cnpj)) {
        return false;
    }

    function calcularDigito(base, pesos) {
        const soma = [...base].reduce((total, caractere, i) => {
            return total + (caractere.charCodeAt(0) - 48) * pesos[i];
        }, 0);

        const resto = soma % 11;

        return resto < 2 ? 0 : 11 - resto;
    }

    const base = cnpj.slice(0, 12);

    const digito1 = calcularDigito(
        base,
        [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    const digito2 = calcularDigito(
        base + digito1,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return cnpj === base + digito1 + digito2;
}