# Estacao Meteorologica

Sistema completo de monitoramento meteorologico com ESP32, API Node.js e aplicativo React Native (Expo).

---

## Estrutura do Projeto

```
aplicativo/
├── backend/
│   ├── config/
│   │   └── index.js              # Configuracoes do servidor
│   ├── controllers/
│   │   └── MeteorologiaController.js
│   ├── middlewares/
│   │   └── requestLogger.js      # Logger de requisicoes
│   ├── models/
│   │   └── MeteorologiaModel.js  # Armazenamento em memoria
│   ├── routes/
│   │   └── meteorologiaRoutes.js
│   ├── services/
│   │   └── MeteorologiaService.js # Validacao e regras de negocio
│   ├── utils/
│   │   └── logger.js             # Logger colorido no terminal
│   ├── app.js                    # Configuracao do Express
│   ├── server.js                 # Inicializacao do servidor
│   ├── package.json
│   ├── .env                      # Variaveis de ambiente (nao commitar)
│   └── .env.example              # Template das variaveis
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DadoCard.js           # Card de sensor reutilizavel
│   │   │   ├── GraficoTemperatura.js  # Grafico de linha
│   │   │   ├── HistoricoCard.js       # Card de historico
│   │   │   └── StatusIndicator.js     # Indicador Online/Offline
│   │   ├── hooks/
│   │   │   └── useMeteorologia.js     # Hook de polling (2s)
│   │   ├── navigation/
│   │   │   └── AppNavigator.js        # Navegacao
│   │   ├── screens/
│   │   │   └── DashboardScreen.js     # Tela principal
│   │   ├── services/
│   │   │   └── api.js                 # Cliente axios
│   │   └── utils/
│   │       └── formatadores.js        # Formatacao de valores
│   ├── App.js
│   ├── app.json
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Pre-requisitos

- [Node.js](https://nodejs.org/) >= 18
- npm
- Expo CLI (`npx expo install`)
- Emulador Android ou dispositivo com Expo Go

---

## Como Instalar e Executar

### Backend

```bash
cd backend
cp .env.example .env    # Copie e ajuste as variaveis
npm install
npm run dev
```

O servidor iniciara na porta 3000.

### Frontend

```bash
cd frontend
npm install
npx expo start
```

Escaneie o QR Code com o Expo Go ou execute no emulador.

---

## Variaveis de Ambiente

### Backend (.env)

| Variavel | Padrao | Descricao |
|----------|--------|-----------|
| `PORT` | `3000` | Porta do servidor |
| `NODE_ENV` | `development` | Ambiente (development/production) |

### Frontend

| Variavel | Descricao |
|----------|-----------|
| `EXPO_PUBLIC_API_URL` | URL da API (opcional, usa localhost por padrao) |

---

## Rotas da API

### Health Check

```
GET /api/health
```

### Receber Dados (ESP32)

```
POST /api/meteorologia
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

### Obter Ultimo Registro

```
GET /api/meteorologia
```

### Obter Historico

```
GET /api/meteorologia/historico
```

---

## Configuracao do ESP32 (Wokwi)

No Wokwi, configure o ESP32 para enviar POST para:

```
http://<IP_DO_COMPUTADOR>:3000/api/meteorologia
```

No emulador Android, use `10.0.2.2` como alias para o localhost do computador.

---

## Deploy

### Backend (Render)

1. Faca push para o GitHub
2. Crie um Web Service no [Render](https://render.com)
3. Conecte o repositorio
4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
5. Adicione a variavel `PORT=3000` no painel

### Frontend (APK com EAS Build)

```bash
cd frontend
npx eas build:android --profile preview
```

---

## Funcionalidades

- Polling automatico a cada 2 segundos
- Indicador Online/Offline
- Cards com icone, valor e unidade para cada sensor
- Grafico de temperatura (DHT22)
- Historico dos ultimos 20 registros
- Pull-to-refresh
- Tratamento de erros com exibicao de "--"
- Logger colorido no terminal do backend
