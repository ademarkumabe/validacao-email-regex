# validacao-email-regex

Validador acadêmico de endereços de e-mail com expressão regular em **JavaScript (Node.js)**.  
Desenvolvido para ambientes controlados — como sistemas universitários ou corporativos — que desejam aceitar **apenas e-mails de provedores confiáveis** e com estrutura previsível.

✅ **Leve** — zero dependências externas  
✅ **Executável** — roda diretamente no terminal com Node.js  
✅ **Testável** — inclui conjunto de testes reais (válidos e inválidos)  
✅ **Educativo** — resultado de análise rigorosa de padrões de e-mail e expressões regulares

---

## 🔍 Regras de validação

O validador aceita apenas e-mails que atendam a **todas** as seguintes condições:

- **Domínios permitidos**:  
  `gmail`, `outlook`, `hotmail`, `yahoo`, `icloud`
- **Extensões aceitas**:  
  `.com`, `.com.br`
- **Parte local (antes do `@`)**:
  - Deve **iniciar com letra minúscula** (`a–z`)
  - Pode conter letras minúsculas, dígitos e **um único separador**: `-`, `_` ou `.`
  - Tamanho total máximo: **30 caracteres**
- **Não aceita**:
  - Letras maiúsculas
  - Espaços em branco (inclusive no início/fim)
  - Mais de um caractere `@`
  - Domínios não listados (ex: `usp.br`, `gotsaklk.com`)
  - Endereços sem parte local (ex: `@gmail.com`)

> ℹ️ A expressão regular foi desenvolvida e testada no **motor de regex do ECMAScript**, utilizado por:
> - **Node.js** (ambiente de execução)
> - **Navegadores modernos** (Chrome, Edge, Firefox)
> - **Visual Studio Code** (busca e replace com regex)

---

### Estrutura do projeto

```
validacao-email-regex/
├── testes/
│ ├── casos.json
│ └── run-tests.js
├── .gitignore
├── LICENSE
├── package.json
├── README.md
├── relatorio-academico.md
└── validator.js
```

## 🚀 Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão **18 ou superior** (LTS atual em 2025)


Instalação e testes:
```bash

node --version

1. Clone o repositório
git clone https://github.com/ademarkumabe/validacao-email-regex.git
cd validacao-email-regex

2. Execute os testes automatizados
O projeto inclui 24 casos de teste (7 válidos + 17 inválidos):
npm test

Saída esperada:
✅ 7/24 testes de e-mail foram validos.

3. Valide um e-mail manualmente
npm run validate -- "seu.email@gmail.com"

Opção B: Diretamente com Node.js
node validator.js "seu.email@gmail.com"

✅ Saída: VÁLIDO
❌ Saída: INVÁLIDO 

⚠️ Sempre envolva o e-mail em aspas duplas para evitar problemas com caracteres especiais ou espaços. 
