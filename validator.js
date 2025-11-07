const EMAIL_REGEX = /^(([^\WA-Z0-9][a-z0-9]{1,15}[-._][a-z0-9]{1,15})|([^\WA-Z0-9][a-z0-9]{1,20}))@{1}(gmail|outlook|hotmail|yahoo|icloud)\.(com|com.br)$/;

// /^(([a-z][a-z0-9]{0,14}[-._][a-z0-9]{1,15})|([a-z][a-z0-9]{1,29}))@(gmail|outlook|hotmail|yahoo|icloud)\.(com|com\.br)$/;


/**
 * Valida se um e-mail segue as regras acadêmicas definidas.
 * @param {string} email - Endereço de e-mail a ser validado
 * @returns {boolean} true se válido, false caso contrário
 */
function isValidEmail(email) {
    return EMAIL_REGEX.test(email);
}

// Permitir uso via linha de comando
if (require.main === module) {
    const email = process.argv[2];
    if (!email) {
        console.log('Uso: node validator.js "usuario@dominio.com"');
        process.exit(1);
    }
    console.log(isValidEmail(email) ? 'VÁLIDO' : 'INVÁLIDO');
}

module.exports = { isValidEmail };

