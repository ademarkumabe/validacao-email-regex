const { isValidEmail } = require('../validator');
const fs = require('fs');
var validos = 0;
var invalidos = 0;


const { emails } = JSON.parse(fs.readFileSync(__dirname + '/casos.json', 'utf8'));

console.log('🔍 Resultado da validação:');
emails.forEach(email => {
    const status = isValidEmail(email) ? 'VÁLIDO' : 'INVÁLIDO';

    if (status === 'VÁLIDO')
        validos++;
    else 
        invalidos++;


    console.log(`${status.padEnd(9)} | "${email}"`);
});

console.log('\n Resumo:');
console.log(`Válidos:   ${validos}`);
console.log(`Inválidos: ${invalidos}`);