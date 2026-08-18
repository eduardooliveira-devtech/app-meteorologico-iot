# Backend - Estacao Meteorologica

API REST construida com Node.js e Express para receber, armazenar e servir dados meteorologicos coletados pelo ESP32, e consultar dados climaticos externos via Open-Meteo.

---

## Stack

- **Runtime:** Node.js >= 18
- **Framework:** Express 4.x
- **CORS:** habilitado para todas as origens
- **Armazenamento:** em memoria (array, max 20 registros ESP32, 30 registros externo)
- **API Externa:** Open-Meteo (gratuita, sem chave de API)
- **Deploy:** [Render](https://render.com)

---

## Estrutura

```
backend/
├── config/
│   └── index.js                  # Carrega .env, exporta config e coordenadas
├── controllers/
│   ├── MeteorologiaController.js # Rotas do sensor ESP32
│   └── ClimaExternoController.js # Rotas do clima externo
├── middlewares/
│   └── requestLogger.js          # Logger de requisicoes HTTP
├── models/
│   ├── MeteorologiaModel.js      # Armazenamento em memoria (ESP32)
│   └── ClimaExternoModel.js      # Armazenamento em memoria (externo)
├── routes/
│   ├── meteorologiaRoutes.js     # /api/meteorologia
│   └── climaExternoRoutes.js     # /api/clima
├── services/
│   ├── MeteorologiaService.js    # Validacao de dados do sensor
│   └── ClimaExternoService.js    # Busca na Open-Meteo + cache
├── utils/
│   ├── logger.js                 # Logger colorido no terminal
│   └── weatherCodes.js           # Codigos WMO em portugues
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
services/        ← Valida dados, busca API externa, aplica cache
      │
      ▼
models/          ← Armazena/recupera dados em memoria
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
| `CLIMA_LATITUDE` | `-1.29389` | Latitude da cidade |
| `CLIMA_LONGITUDE` | `-47.92639` | Longitude da cidade |
| `CLIMA_TIMEZONE` | `America/Belem` | Timezone da cidade |
| `CLIMA_CIDADE` | `Castanhal` | Nome da cidade |
| `CLIMA_ESTADO` | `PA` | Estado |

---

## Rotas da API

### Health Check

```
GET /api/health
```

Resposta (200):
```json
{
  "status": "online",
  "mensagem": "API de Monitoramento Meteorologico",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

---

### Sensor Meteorologico (ESP32)

#### Receber Dados

```
POST /api/meteorologia
Content-Type: application/json
```

Body:
```json
{
  "temperaturaDHT": 24.00,
  "umidade": 40.00,
  "pressao": 1013.27,
  "altitude": -0.17
}
```

Resposta (200):
```json
{
  "mensagem": "Dados recebidos com sucesso.",
  "registro": {
    "temperaturaDHT": 24.00,
    "umidade": 40.00,
    "pressao": 1013.27,
    "altitude": -0.17,
    "dataRecebimento": "2025-01-15T10:30:00.000Z"
  }
}
```

#### Obter Ultimo Registro

```
GET /api/meteorologia
```

#### Obter Historico

```
GET /api/meteorologia/historico
```

---

### Clima Externo (Open-Meteo)

#### Obter Clima Atual

```
GET /api/clima
```

Resposta (200):
```json
{
  "temperatura": 24.2,
  "umidade": 90,
  "sensacaoTermica": 27.7,
  "pressao": 1014.7,
  "codigoTempo": 0,
  "descricao": "Ceu Limpo",
  "icone": "sunny",
  "ventoVelocidade": 10.7,
  "ventoDirecao": 60,
  "dataRecebimento": "2025-01-15T10:30:00.000Z"
}
```

Se a API externa estiver indisponivel, retorna dados do cache com aviso.
Se nao houver cache, retorna HTTP 503.

#### Obter Historico Climatico

```
GET /api/clima/historico
```

---

## Cache do Clima Externo

- TTL: 10 minutos
- Armazenado em variavel do modulo (reinicia com o servidor)
- Evita chamadas frequentes a API Open-Meteo
- Se a API externa falhar, os dados em cache sao retornados com campo `aviso`

---

## Deploy no Render

1. Faca push para o GitHub
2. Crie um **Web Service** no [Render](https://render.com)
3. Conecte o repositorio
4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
5. Adicione as variaveis de ambiente no painel (PORT, CLIMA_*)

---

## Funcionalidades

- Duas fontes de dados independentes (ESP32 e Open-Meteo)
- Validacao de dados meteorologicos do sensor
- Busca na API Open-Meteo com cache de 10 minutos
- Traducao de codigos WMO para portugues
- Armazenamento em memoria com limite de registros
- Logger colorido no terminal com method, URL, status e duracao
- CORS habilitado para todas as origens
- Tratamento centralizado de erros
- Fallback para cache quando API externa indisponivel
