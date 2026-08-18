#include <WiFiClient.h>
#include <HTTPClient.h>
#include "api.h"

#ifndef API_HOST
#define API_HOST "app-meteorologico-iot.onrender.com"
#endif

#ifndef API_PORT
#define API_PORT 80
#endif

#define API_PATH "/api/meteorologia"
#define API_TIMEOUT 10000

void enviarDados(
  float temperaturaDHT,
  float umidade,
  float temperaturaBMP,
  float pressao,
  float altitude
) {

  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("ERRO: WiFi desconectado. Dados nao enviados.");
    return;
  }

  HTTPClient http;

  String url = "http://";
  url += API_HOST;
  url += ":";
  url += API_PORT;
  url += API_PATH;

  http.begin(url);
  http.setTimeout(API_TIMEOUT);
  http.addHeader("Content-Type", "application/json");

  String json = "{";
  json += "\"temperaturaDHT\":" + String(temperaturaDHT, 2) + ",";
  json += "\"umidade\":" + String(umidade, 2) + ",";
  json += "\"temperaturaBMP\":" + String(temperaturaBMP, 2) + ",";
  json += "\"pressao\":" + String(pressao, 2) + ",";
  json += "\"altitude\":" + String(altitude, 2);
  json += "}";

  Serial.println("Enviando dados para a API...");
  Serial.println(json);

  int codigoResposta = http.POST(json);

  if (codigoResposta > 0) {

    Serial.print("Resposta HTTP: ");
    Serial.println(codigoResposta);

    if (codigoResposta == HTTP_CODE_OK) {
      String resposta = http.getString();
      Serial.println("Dados enviados com sucesso!");
      Serial.println("Resposta: " + resposta);
    } else {
      Serial.println("ERRO: Resposta inesperada da API.");
    }

  } else {

    Serial.print("ERRO ao enviar dados: ");
    Serial.println(http.errorToString(codigoResposta));

  }

  http.end();

  Serial.println();
  Serial.println("------------------------------");
  Serial.println();
}
