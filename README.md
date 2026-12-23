# Calculadora React — Desafio DIO

Aplicação completa de **Calculadora** desenvolvida em **React**, **TypeScript** e **Tailwind CSS** para o desafio **"Criando Uma Calculadora Com React"** da [Digital Innovation One (DIO)](https://www.dio.me/), baseada no repositório original [digitalinnovationone/trilha-react-desafio01-calculadora](https://github.com/digitalinnovationone/trilha-react-desafio01-calculadora) e expandida com foco em engenharia front-end de produção.

## Funcionalidades e diferenciais

- **Motor de cálculo desacoplado (`calculatorEngine.ts`)**: lógica pura em funções isoladas e `reducer` determinístico, mantendo o JSX livre de regras matemáticas.
- **Precisão numérica segura**: escala decimal exata para soma, subtração e multiplicação aliada à normalização de ponto flutuante IEEE-754, eliminando ruídos clássicos como `0.1 + 0.2 = 0.30000000000000004`.
- **Operações encadeadas e repetição de `=`**: calcula resultados intermediários automaticamente ao encadear operadores e repete a última operação ao pressionar `=` novamente.
- **Substituição limpa de operador**: permite trocar o operador antes de digitar o segundo número sem corromper o estado atual.
- **Proteção contra divisão por zero**: exibe alerta explícito com ícone e mensagem amigável (`Divisão por zero`) e bloqueia operações inválidas até limpar (`AC` / `Esc`) ou iniciar uma nova entrada numérica.
- **Teclado físico completo com feedback visual**: suporta `0-9`, `.` / `,`, `+`, `-`, `*`, `/`, `%`, `Enter` / `=`, `Backspace` e `Escape`, destacando a tecla pressionada na tela.
- **Histórico recente persistido**: salva as últimas 25 operações no `localStorage`, com painel colapsável, reutilização de resultado em um clique e botão para limpar histórico.
- **Acessibilidade e ergonomia**: atributos `aria-label`, `aria-live`, `role="alert"`, foco visível (`focus-visible`), fonte monoespaçada tabular (`JetBrains Mono` + `tabular-nums`) no visor e suporte a `prefers-reduced-motion`.

## Estrutura de arquivos

```text
.
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx
    ├── types/
    │   └── calculator.ts
    ├── utils/
    │   └── calculatorEngine.ts
    ├── hooks/
    │   ├── useCalculator.ts
    │   └── useKeyboardCalculator.ts
    └── components/
        ├── CalculatorButton.tsx
        ├── CalculatorDisplay.tsx
        ├── CalculatorKeypad.tsx
        ├── HistoryPanel.tsx
        └── KeyboardShortcutsBar.tsx
```

## Atalhos de teclado

| Tecla | Ação |
| --- | --- |
| `0` – `9` | Inserir dígito |
| `.` ou `,` | Inserir ponto decimal |
| `+` `-` `*` `/` | Selecionar operador |
| `%` | Calcular porcentagem |
| `Enter` ou `=` | Calcular resultado |
| `Backspace` | Apagar último dígito (`DEL`) |
| `Escape` ou `Delete` | Limpar tudo (`AC`) |

## Como executar localmente

### Pré-requisitos

- Node.js 18+
- npm 9+

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Verificar tipagem TypeScript
npm run lint

# 4. Gerar build de produção
npm run build
```

A aplicação ficará disponível em `http://localhost:3000`.

## Publicando no GitHub

Para versionar e enviar o projeto ao seu repositório no GitHub:

```bash
# Inicializar repositório (caso ainda não exista)
git init

# Adicionar os arquivos ao stage
git add .

# Criar commit descritivo
git commit -m "feat: implementa calculadora em React e TypeScript para desafio DIO"

# Vincular ao repositório remoto (substitua pela URL do seu repositório)
git remote add origin https://github.com/SEU-USUARIO/trilha-react-desafio01-calculadora.git

# Definir branch principal e enviar
git branch -M main
git push -u origin main
```

## Referência

- Repositório base do desafio DIO: https://github.com/digitalinnovationone/trilha-react-desafio01-calculadora
