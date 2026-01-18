# Astra - Interpretador Tree-Walker para Rinha

**Astra** é um interpretador tree-walker desenvolvido como projeto de estudo, baseado no desafio da Rinha de Compiladores, implementado em TypeScript utilizando Bun. O nome "Astra" (estrela em latim) reflete a natureza do interpretador: assim como uma estrela guia navegadores através dos céus, o Astra percorre a árvore sintática abstrata (AST) avaliando cada nó com precisão e energia, transformando código em execução.

## Sobre o Desafio

A **Rinha de Compiladores** foi uma competição brasileira de programação que aconteceu em **setembro de 2023**, organizada pela comunidade de desenvolvedores. O desafio consistia em criar um interpretador ou compilador capaz de executar programas escritos na linguagem Rinha, uma linguagem de programação dinâmica similar a JavaScript ou Ruby.

O objetivo da competição era desenvolver uma solução que funcionasse em uma máquina com recursos limitados (2 núcleos e 2GB de RAM), recebendo como entrada uma **Árvore Sintática Abstrata (AST)** no formato JSON. Os participantes tinham que implementar a lógica de interpretação ou compilação para executar os programas corretamente.

## Objetivo do Projeto

Este projeto foi desenvolvido **apenas para fins de estudo**, como um exercício de **treinamento em lógica de programação** e compreensão dos fundamentos de interpretadores. Embora tenha sido inspirado no desafio da Rinha de Compiladores de 2023, este é um projeto independente criado posteriormente para aprendizado pessoal.

A implementação utiliza a abordagem de **Tree-Walker Interpreter**, onde o interpretador percorre a árvore sintática abstrata (AST) e avalia cada nó recursivamente, executando as operações correspondentes.

A escolha por um interpretador tree-walker permite uma implementação mais direta e didática, facilitando o entendimento de como linguagens de programação são executadas internamente. Este tipo de interpretador é ideal para aprendizado, pois demonstra claramente como diferentes tipos de expressões (aritméticas, lógicas, condicionais, funções) são processadas.

## Sobre Este Projeto

**Astra** é um **interpretador tree-walker** implementado em **TypeScript** utilizando o runtime **Bun**. O projeto recebe um arquivo JSON contendo a AST de um programa Rinha e executa o programa, avaliando todas as expressões e produzindo os resultados esperados.

O interpretador utiliza uma abordagem recursiva para percorrer a árvore sintática, avaliando cada expressão de acordo com sua semântica e mantendo um contexto de escopo para variáveis e funções. Com TypeScript como base, o Astra garante type safety e uma experiência de desenvolvimento robusta, alinhada com a preferência por linguagens fortemente tipadas.

### Características

- ✅ Suporte a tipos primitivos: `Int`, `Str`, `Bool`
- ✅ Operações binárias: adição, subtração, multiplicação, divisão, resto, potência
- ✅ Operadores de comparação: igual, diferente, maior, maior ou igual, menor, menor ou igual
- ✅ Operadores lógicos: `And`, `Or`
- ✅ Declaração de variáveis com `let`
- ✅ Funções anônimas e chamadas de função
- ✅ Estruturas condicionais `if/else`
- ✅ Comando `print` para saída
- ✅ Gerenciamento de escopo e closures

### Estrutura do Projeto

```
rinha-compiladores/
├── src/
│   ├── interpreter.ts    # Classe principal do interpretador
│   ├── typing.ts         # Definições de tipos TypeScript
│   └── cmd/
│       ├── binary.ts     # Lógica de operações binárias
│       └── print.ts      # Lógica do comando print
├── examples/             # Exemplos de programas Rinha
├── index.ts              # Ponto de entrada da aplicação
└── package.json
```

### Requisitos

Para executar o interpretador, você precisa ter **Bun** instalado.

**Nota:** Caso queira criar mais testes ou gerar ASTs a partir de arquivos `.rinha`, é necessário ter **Rust** instalado e instalar o crate `rinha`:

```bash
cargo install rinha
```

Isso permite gerar arquivos JSON (AST) a partir de arquivos `.rinha` usando o comando `rinha`.

### Como Usar

1. **Instalar dependências:**
   ```bash
   bun install
   ```

2. **Executar um programa:**
   ```bash
   bun run index.ts --file examples/fib.json
   ```

3. **Gerar AST e executar:**
   ```bash
   # Primeiro, gere o JSON a partir do arquivo .rinha (requer a ferramenta rinha)
   rinha examples/fib.rinha > examples/fib.json
   
   # Depois execute
   bun run index.ts --file examples/fib.json
   ```

4. **Usar scripts de desenvolvimento:**
   ```bash
   bun run dev:fib        # Executa o exemplo de Fibonacci
   bun run dev:sum        # Executa o exemplo de soma
   bun run dev:print      # Executa o exemplo de print
   bun run dev:let        # Executa o exemplo de let
   bun run dev:combination # Executa o exemplo de combinação
   ```

### Build

Para compilar o projeto em um executável standalone:

```bash
bun build index.ts --outfile astra --compile
```

Isso gerará um executável chamado `astra` que pode ser executado diretamente:

```bash
./astra --file examples/print.json
```

O executável compilado é independente e não requer Bun ou Node.js para ser executado.

### Exemplo de Programa

```rinha
let fib = fn (n) => {
  if (n < 2) {
    n
  } else {
    fib(n - 1) + fib(n - 2)
  }
};

print(fib(10))
```

### Como Funciona

1. **Astra** recebe um arquivo JSON contendo a AST
2. A classe `Interpreter` (o núcleo do Astra) percorre a árvore recursivamente
3. Cada tipo de expressão é avaliado de acordo com sua semântica:
   - **Valores primitivos** retornam seu valor diretamente
   - **Operações binárias** avaliam ambos os operandos e aplicam a operação
   - **Variáveis** são buscadas no escopo atual (stack)
   - **Funções** criam closures que capturam o escopo atual
   - **Chamadas de função** criam um novo escopo com os parâmetros
   - **Condicionais** avaliam a condição e executam o branch apropriado

### Tecnologias Utilizadas

- **TypeScript**: Linguagem fortemente tipada que garante type safety e uma experiência de desenvolvimento robusta
- **Bun**: Runtime JavaScript rápido e moderno, otimizado para performance
- **Tree-Walker Pattern**: Padrão de interpretação que percorre a AST recursivamente, avaliando cada nó com precisão

---

**Referências:**
- [Repositório oficial da Rinha de Compiladores](https://github.com/aripiprazole/rinha-de-compiler)
