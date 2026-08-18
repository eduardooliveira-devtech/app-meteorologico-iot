# Estacao Meteorologica

Sistema completo de monitoramento meteorologico com ESP32, API Node.js e aplicativo React Native (Expo).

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
│   ├── .env.example              # Template das variaveis
│   └── README.md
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

No arquivo `esp32/src/api.cpp`, configure as constantes `API_HOST` e `API_PORT` para apontar ao backend:

```cpp
#define API_HOST "app-meteorologico-iot.onrender.com"
#define API_PORT 80
```

Para ambiente local, use o IP do seu computador:

```cpp
#define API_HOST "192.168.1.100"
#define API_PORT 3000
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

## Simulacao Wokwi (ESP32)

O firmware do ESP32 foi desenvolvido e simulado no [Wokwi](https://wokwi.com). Para rodar a simulacao:

1. Acesse [wokwi.com](https://wokwi.com) e crie um novo projeto Arduino
2. Copie o conteudo de `esp32/diagram.json` para o diagrama do projeto
3. Copie todos os arquivos de `esp32/src/` para o projeto
4. As bibliotecas serao detectadas via `libraries.txt`
5. Configure o IP do servidor em `api.cpp` (`API_HOST` e `API_PORT`)
6. Clique em **Start**

Para testar localmente, use o IP da sua maquina no `API_HOST`. No emulador Android, use `10.0.2.2` como alias para o localhost.

> Detalhes completos: veja [esp32/README.md](esp32/README.md)

---

## Funcionalidades

- Simulacao completa no Wokwi (ESP32 + BMP180 + DHT22)
- Polling automatico a cada 2 segundos
- Indicador Online/Offline
- Cards com icone, valor e unidade para cada sensor
- Grafico de temperatura (DHT22)
- Historico dos ultimos 20 registros
- Pull-to-refresh
- Tratamento de erros com exibicao de "--"
- Logger colorido no terminal do backend
