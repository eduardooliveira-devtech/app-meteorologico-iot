# Backend - Estacao Meteorologica

API REST construida com Node.js e Express para receber, armazenar e servir dados meteorologicos coletados pelo ESP32.

---

## Stack

- **Runtime:** Node.js >= 18
- **Framework:** Express 4.x
- **CORS:** habilitado para todas as origens
- **Armazenamento:** em memoria (array, max 20 registros)
- **Deploy:** [Render](https://render.com)

---

## Estrutura

```
backend/
├── config/
│   └── index.js                  # Carrega .env, exporta PORT e NODE_ENV
├── controllers/
│   └── MeteorologiaController.js # Logica de cada rota
├── middlewares/
│   └── requestLogger.js          # Logger de requisicoes HTTP
├── models/
│   └── MeteorologiaModel.js      # Armazenamento em memoria
├── routes/
│   └── meteorologiaRoutes.js     # Definicao das rotas
├── services/
│   └── MeteorologiaService.js    # Validacao e regras de negocio
├── utils/
│   └── logger.js                 # Logger colorido no terminal
├── app.js                        # Configuracao do Express
├── server.js                     # Ponto de entrada
├── package.json
├── .env                          # Variaveis de ambiente (nao commitar)
└── .env.example                  # Template das variaveis
```

---

## Arquitetura MVC

```
Requisicao HTTP
      │
      ▼
   routes/        ← Define os endpoints
      │
      ▼
middlewares/      ← requestLogger (log antes da resposta)
      │
      ▼
controllers/     ← Recebe a requisicao, chama o service
      │
      ▼
services/        ← Valida dados, aplica regras de negocio
      │
      ▼
models/          ← Armazena/recupera dados
```

---

## Como Instalar e Executar

```bash
cd backend
cp .env.example .env    # Copie e ajuste as variaveis
npm install
npm run dev             # Com nodemon (reinicia automaticamente)
# ou
npm start               # Producao
```

O servidor iniciara na porta definida em `.env` (padrao: 3000).

---

## Variaveis de Ambiente

| Variavel | Padrao | Descricao |
|----------|--------|-----------|
| `PORT` | `3000` | Porta do servidor |
| `NODE_ENV` | `development` | Ambiente (development/production) |

---

## Rotas da API

### Health Check

```
GET /api/health
```

Resposta (200):
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

### Receber Dados (POST - ESP32)

```
POST /api/meteorologia
Content-Type: application/json
```

Body:
```json
{
  "temperaturaDHT": 24.00,
  "umidade": 40.00,
  "temperaturaBMP": 23.50,
  "pressao": 1013.27,
  "altitude": -0.17
}
```

Resposta (201):
```json
{
  "mensagem": "Dados recebidos com sucesso",
  "dados": {
    "id": 1,
    "temperaturaDHT": 24.00,
    "umidade": 40.00,
    "temperaturaBMP": 23.50,
    "pressao": 1013.27,
    "altitude": -0.17,
    "timestamp": "2025-01-15T10:30:00.000Z"
  }
}
```

### Obter Ultimo Registro

```
GET /api/meteorologia
```

Resposta (200):
```json
{
  "id": 1,
  "temperaturaDHT": 24.00,
  "umidade": 40.00,
  "temperaturaBMP": 23.50,
  "pressao": 1013.27,
  "altitude": -0.17,
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

### Obter Historico

```
GET /api/meteorologia/historico
```

Resposta (200):
```json
[
  {
    "id": 1,
    "temperaturaDHT": 24.00,
    "umidade": 40.00,
    "temperaturaBMP": 23.50,
    "pressao": 1013.27,
    "altitude": -0.17,
    "timestamp": "2025-01-15T10:30:00.000Z"
  }
]
```

---

## Deploy no Render

1. Faca push para o GitHub
2. Crie um **Web Service** no [Render](https://render.com)
3. Conecte o repositorio
4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
5. Adicione a variavel `PORT=3000` no painel do Render

---

## Funcionalidades

- Validacao de dados meteorologicos (ranges aceitaveis)
- Armazenamento em memoria com limite de 20 registros
- Logger colorido no terminal com method, URL, status e duracao
- CORS habilitado para todas as origens
- Tratamento centralizado de erros
