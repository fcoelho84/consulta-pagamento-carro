# Node Express Simple Boilerplate

API de consulta e cálculo de dívidas veiculares com múltiplos provedores de dados e opções de pagamento.

## 🚀 Como Rodar

### Pré-requisitos
- Node.js (versão recomendada: 18+)
- npm ou yarn

### Instalação
```bash
npm install
```

### Scripts disponíveis
- `npm run dev` - Inicia o servidor em modo desenvolvimento com hot-reload (usando nodemon)
- `npm run build` - Compila o TypeScript para JavaScript
- `npm run start` - Inicia o servidor em produção (requer build prévio)

### Exemplo de uso
```bash
# Desenvolvimento
npm run dev

# Produção
npm run build
npm run start
```

O servidor estará disponível em `http://localhost:3000`

## 🏗️ Decisões Técnicas

### Tecnologias Escolhidas
- **TypeScript**: Tipagem estática para maior segurança e manutenibilidade
- **Express**: Framework web minimalista e flexível
- **Zod**: Validação de schemas (embora atualmente usado apenas para tipagem)
- **Decimal.js**: Cálculos monetários precisos evitando problemas de ponto flutuante
- **date-fns**: Manipulação de datas com API funcional
- **fast-xml-parser**: Parser XML leve e performático

### Estrutura do Projeto
```
src/
├── index.ts                   # Entry point e definição de rotas
├── modules/                   # Módulos de domínio
│   ├── debts/                 # Lógica de cálculo de dívidas
│   ├── payments/              # Lógica de opções de pagamento
│   └── providers/             # Integração com provedores externos
|   ├── plate/                 # Validação e formatação de placas
└── utils/                     # Utilitários compartilhados
```

## ⚖️ Trade-offs

### Design Patterns
- **Decisão**: Implementação de Strategy/Adapter patterns
- **Benefício**: Alta extensibilidade e manutenibilidade a longo prazo
- **Custo**: Complexidade inicial maior, mais arquivos e abstrações
- **Justificativa**: Projeto boilerplate focado em boas práticas para escalabilidade

### TypeScript Strict Mode
- **Decisão**: `strict: true` no tsconfig
- **Benefício**: Máxima segurança de tipos
- **Custo**: Curva de aprendizado inicial, mais verbosidade
- **Justificativa**: Previne bugs em tempo de compilação

### Singletons 
- **Decisão**: Services exportados como singletons
- **Benefício**: Simplicidade de uso
- **Custo**: brigatoriedade de manter os Services estritamente stateless
- **Justificativa**: Simplicidade para projeto boilerplate, pode ser refatorado para DI se necessário

## 📡 Endpoints

### `GET /placa/:plate`
Consulta dívidas de um veículo pela placa

**Response:**
```json
{
  "placa": "ABC1234",
  "debitos": [
    {
      "tipo": "IPVA",
      "valor_original": "1500.00",
      "valor_atualizado": "1590.00",
      "vencimento": "2024-01-10",
      "dias_atraso": 120
    }
  ],
  "pagamentos": {
    "opcoes": [
      {
        "tipo": "SOMENTE_IPVA",
        "valor_base": 1590.00,
        "pix": { "total_com_desconto": "1510.50" },
        "cartao_credito": { "total_com_juros": "1749.00" }
      },
      {
        "tipo": "TOTAL",
        "valor_base": 1890.50,
        "pix": { "total_com_desconto": "1795.98" },
        "cartao_credito": { "total_com_juros": "2079.55" }
      }
    ]
  }
}
```

### `GET /api/providers/:provider`
Endpoint para debug/mock dos provedores (a ou b)

### `GET /`
Health check básico

## 📝 Licença
Este é um projeto boilerplate para fins educacionais e de desenvolvimento.
