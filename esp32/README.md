# ESP32 - Estacao Meteorologica

Firmware para o ESP32 desenvolvido no [Wokwi](https://wokwi.com), responsavel por ler dados de sensores meteorologicos e envia-los para a API backend.

---

## Hardware

| Componente | Modelo | Funcao |
|------------|--------|--------|
| Microcontrolador | ESP32 DevKit C V4 | Processamento e conexao WiFi |
| Sensor de Pressao | BMP180 | Temperatura, pressao atmosferica e altitude |
| Sensor de Umidade | DHT22 | Temperatura e umidade relativa |

---

## Conexoes

### BMP180 (I2C)

| BMP180 | ESP32 | Cor |
|--------|-------|-----|
| VCC | 3V3 | Vermelho |
| GND | GND.1 | Preto |
| SDA | GPIO 22 | Verde |
| SCL | GPIO 21 | Verde |

### DHT22

| DHT22 | ESP32 | Cor |
|-------|-------|-----|
| VCC | 3V3 | Vermelho |
| GND | GND.1 | Preto |
| SDA | GPIO 17 | Verde |

---

## Estrutura dos Arquivos

```
esp32/
├── README.md                 # Este arquivo
├── diagram.json              # Diagrama do circuito Wokwi
└── src/
    ├── Meteorologia.ino      # Codigo principal (setup + loop)
    ├── wifi.h                # Declaracao de conectarWiFi()
    ├── wifi.cpp              # Implementacao da conexao WiFi
    ├── api.h                 # Declaracao de enviarDados()
    ├── api.cpp               # Implementacao do envio HTTP POST
    └── libraries.txt         # Lista de bibliotecas Wokwi
```

---

## Bibliotecas Necessarias

Listadas em `src/libraries.txt` para o Wokwi:

- **Adafruit BMP085 Library** — Leitura do sensor BMP180
- **DHT sensor library** — Leitura do sensor DHT22
- **Adafruit Unified Sensor** — Dependencia do DHT library

---

## Como Rodar no Wokwi

1. Acesse [wokwi.com](https://wokwi.com) e crie um novo projeto Arduino
2. Copie o conteudo de `diagram.json` para o arquivo de diagrama do projeto
3. Copie todos os arquivos de `src/` para o projeto
4. As bibliotecas serao detectadas automaticamente via `libraries.txt`
5. Clique em **Start** para simular

> **Importante:** Para enviar dados ao backend, configure o IP correto em `api.cpp` via `API_HOST` e `API_PORT`.

---

## Configuracao do Servidor

No arquivo `api.cpp`, defina as constantes para apontar ao backend:

```cpp
#define API_HOST 
#define API_PORT 80
```

Para ambiente local (Wokwi), use o IP do seu computador:

```cpp
#define API_HOST "192.168.1.100"  // IP da sua maquina
#define API_PORT 3000
```

Para o Wokwi com o emulador Android, use `10.0.2.2` como alias para o localhost do computador.

---

## Fluxo de Dados

```
ESP32 (loop a cada 2s)
  │
  ├── Le DHT22  → temperaturaDHT, umidade
  ├── Le BMP180 → temperaturaBMP, pressao, altitude
  │
  └── POST /api/meteorologia
        {
          "temperaturaDHT": 24.00,
          "umidade": 40.00,
          "temperaturaBMP": 23.50,
          "pressao": 1013.27,
          "altitude": -0.17
        }
```

---

## Monitor Serial

O firmware imprime no Serial (115200 baud):

```
Conectando ao WiFi: Wokwi-GUEST
...
WiFi conectado com sucesso!
IP: 192.168.1.100

Iniciando sensores...

BMP180 inicializado com sucesso!
DHT22 inicializado com sucesso!

===== DHT22 =====
Temperatura: 24.00 °C
Umidade: 40.00 %

===== BMP180 =====
Temperatura: 23.50 °C
Pressao: 1013.27 hPa
Altitude: -0.17 m

------------------------------

Enviando dados para a API...
Resposta HTTP: 200
Dados enviados com sucesso!
```
