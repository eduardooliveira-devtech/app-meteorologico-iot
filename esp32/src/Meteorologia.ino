#include <Wire.h>
#include <Adafruit_BMP085.h>
#include <DHT.h>
#include "wifi.h"
#include "api.h"

//----------------------
// Configuração do DHT22
//----------------------

#define DHTPIN 17
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

//----------------------
// Configuração do BMP180
//----------------------

Adafruit_BMP085 bmp;


//==================================================
// SETUP
//==================================================

void setup() {

  Serial.begin(115200);

  conectarWiFi();

  // SDA = GPIO 22
  // SCL = GPIO 21
  Wire.begin(22, 21);

  Serial.println();
  Serial.println("Iniciando sensores...");
  Serial.println();

  // Inicializa o DHT22
  dht.begin();

  // Inicializa o BMP180
  if (!bmp.begin()) {

    Serial.println("ERRO: BMP180 nao encontrado!");
    Serial.println("Verifique as ligacoes.");
    while (1);

  }

  Serial.println("BMP180 inicializado com sucesso!");
  Serial.println("DHT22 inicializado com sucesso!");
  Serial.println();
}


//==================================================
// LOOP
//==================================================

void loop() {

  //----------------------
  // DHT22
  //----------------------

  float temperaturaDHT = dht.readTemperature();
  float umidade = dht.readHumidity();


  //----------------------
  // BMP180
  //----------------------

  float temperaturaBMP = bmp.readTemperature();
  float pressao = bmp.readPressure() / 100.0; // hPa

  // altitude calculada considerando
  // pressão ao nível do mar = 1013.25 hPa

  float altitude = bmp.readAltitude();


  //----------------------
  // Verificação de erros
  //----------------------

  if (isnan(temperaturaDHT) || isnan(umidade)) {

    Serial.println("Erro ao ler o DHT22!");
    Serial.println();

  } else {

    Serial.println("===== DHT22 =====");
    Serial.print("Temperatura: ");
    Serial.print(temperaturaDHT);
    Serial.println(" °C");

    Serial.print("Umidade: ");
    Serial.print(umidade);
    Serial.println(" %");

    Serial.println();

  }


  //----------------------
  // BMP180
  //----------------------

  Serial.println("===== BMP180 =====");

  Serial.print("Temperatura: ");
  Serial.print(temperaturaBMP);
  Serial.println(" °C");

  Serial.print("Pressao: ");
  Serial.print(pressao);
  Serial.println(" hPa");

  Serial.print("Altitude: ");
  Serial.print(altitude);
  Serial.println(" m");

  Serial.println();
  Serial.println("------------------------------");
  Serial.println();

  enviarDados(
  temperaturaDHT,
  umidade,
  temperaturaBMP,
  pressao,
  altitude
  );

delay(2000);
}