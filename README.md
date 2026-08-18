# Estacao Meteorologica

Sistema completo de monitoramento meteorologico com ESP32, API Node.js e aplicativo React Native (Expo). Integra dados locais do sensor com dados climaticos externos da API Open-Meteo.

---

## Estrutura do Projeto

```
aplicativo/
├── esp32/
│   ├── src/
│   │   ├── Meteorologia.ino      # Codigo principal (setup + loop)
│   │   ├── wifi.h / wifi.cpp     # Conexao WiFi
│   │   ├── api.h / api.cpp       # Envio HTTP POST para a API
│   │   └── libraries.txt         # Bibliotecas Wokwi
│   ├── diagram.json              # Diagrama do circuito Wokwi
│   └── README.md
│
├── backend/
│   ├── config/
│   │   └── index.js              # Configuracoes do servidor
│   ├── controllers/
│   │   ├── MeteorologiaController.js
│   │   └── ClimaExternoController.js
│   ├── middlewares/
│   │   └── requestLogger.js      # Logger de requisicoes
│   ├── models/
│   │   ├── MeteorologiaModel.js  # Armazenamento em memoria (ESP32)
│   │   └── ClimaExternoModel.js  # Armazenamento em memoria (externo)
│   ├── routes/
│   │   ├── meteorologiaRoutes.js
│   │   └── climaExternoRoutes.js
│   ├── services/
│   │   ├── MeteorologiaService.js
│   │   └── ClimaExternoService.js # Integra com Open-Meteo
│   ├── utils/
│   │   ├── logger.js
│   │   └── weatherCodes.js       # Codigos WMO em portugues
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ClimaCard.js           # Card do clima externo
│   │   │   ├── DadoCard.js            # Card de sensor reutilizavel
│   │   │   ├── DiferencaCard.js       # Comparacao local vs externo
│   │   │   ├── GraficoTemperatura.js  # Grafico dual-line
│   │   │   ├── HistoricoCard.js       # Card de historico
│   │   │   └── StatusIndicator.js     # Indicador Online/Offline
│   │   ├── hooks/
│   │   │   ├── useMeteorologia.js     # Polling sensor (2s)
│   │   │   └── useClimaExterno.js     # Polling clima externo (10min)
│   │   ├── navigation/
│   │   │   └── AppNavigator.js
│   │   ├── screens/
│   │   │   └── DashboardScreen.js     # Tela principal
│   │   ├── services/
│   │   │   └── api.js
│   │   └── utils/
│   │       ├── formatadores.js
│   │       └── weatherCodes.js        # Traducao WMO codes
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
- [Wokwi](https://wokwi.com) (conta gratuita para simulacao do ESP32)

---

## Como Instalar e Executar

### ESP32 (Simulacao Wokwi)

Acesse [wokwi.com](https://wokwi.com), crie um projeto Arduino e copie os arquivos de `esp32/src/`. Veja [esp32/README.md](esp32/README.md) para detalhes.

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
| `CLIMA_LATITUDE` | `-1.29389` | Latitude da cidade (Open-Meteo) |
| `CLIMA_LONGITUDE` | `-47.92639` | Longitude da cidade (Open-Meteo) |
| `CLIMA_TIMEZONE` | `America/Belem` | Timezone da cidade |
| `CLIMA_CIDADE` | `Castanhal` | Nome da cidade |
| `CLIMA_ESTADO` | `PA` | Estado |

### Frontend

| Variavel | Descricao |
|----------|-----------|
| `EXPO_PUBLIC_API_URL` | URL da API (opcional, usa Render por padrao) |

---

## Rotas da API

### Health Check

```
GET /api/health
```

### Dados do Sensor (ESP32)

| Rota | Metodo | Descricao |
|------|--------|-----------|
| `/api/meteorologia` | POST | Receber dados do ESP32 |
| `/api/meteorologia` | GET | Obter ultimo registro |
| `/api/meteorologia/historico` | GET | Obter historico (max 20) |

### Clima Externo (Open-Meteo)

| Rota | Metodo | Descricao |
|------|--------|-----------|
| `/api/clima` | GET | Obter clima atual da cidade |
| `/api/clima/historico` | GET | Obter historico climatico (max 30) |

---

## Fluxo de Dados

```
Open-Meteo API ──┐                  ┌── ClimaCard (Clima da Cidade)
                 ├─► Backend ──► ──┤
ESP32/Wokwi ─────┘    Node.js      ├── DadoCard (Sensor Local)
                                   ├── DiferencaCard (Comparacao)
                                   └── Grafico (Dual-line)
```

- **Sensor local:** polling a cada 2 segundos
- **Clima externo:** polling a cada 10 minutos (cache no backend)
- As duas fontes sao independentes — se uma cair, a outra continua funcionando

---

## Configuracao do ESP32 (Wokwi)

No arquivo `esp32/src/api.cpp`, configure as constantes `API_HOST` e `API_PORT`:

```cpp
#define API_HOST "app-meteorologico-iot.onrender.com"
#define API_PORT 80
```

Para ambiente local, use o IP do seu computador:

```cpp
#define API_HOST "192.168.1.100"
#define API_PORT 3000
```

No emulador Android, use `10.0.2.2` como alias para o localhost.

---

## Deploy

### Backend (Render)

1. Faca push para o GitHub
2. Crie um Web Service no [Render](https://render.com)
3. Conecte o repositorio
4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
5. Adicione as variaveis de ambiente no painel (PORT, CLIMA_*)

### Frontend (APK com EAS Build)

```bash
cd frontend
npx eas build:android --profile preview
```

---

## Simulacao Wokwi (ESP32)

1. Acesse [wokwi.com](https://wokwi.com) e crie um novo projeto Arduino
2. Copie o conteudo de `esp32/diagram.json` para o diagrama do projeto
3. Copie todos os arquivos de `esp32/src/` para o projeto
4. As bibliotecas serao detectadas via `libraries.txt`
5. Configure o IP do servidor em `api.cpp` (`API_HOST` e `API_PORT`)
6. Clique em **Start**

> Detalhes completos: veja [esp32/README.md](esp32/README.md)

---

## Funcionalidades

- Duas fontes de dados: sensor local (ESP32) e API externa (Open-Meteo)
- Comparacao em tempo real entre temperatura local e externa
- Grafico de temperatura com duas linhas (local + externa)
- Polling automatico do sensor a cada 2 segundos
- Polling do clima externo a cada 10 minutos (com cache)
- Indicador Online/Offline para cada fonte de dados
- Cards com icone, valor e unidade para cada sensor
- Historico dos ultimos 20 registros do sensor
- Pull-to-refresh
- Tratamento de erros por fonte de dados (independentes)
- Logger colorido no terminal do backend
- Simulacao completa no Wokwi (ESP32 + BMP180 + DHT22)
