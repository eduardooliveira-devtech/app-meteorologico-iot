#include <WiFi.h>
#include "wifi.h"

#ifndef WIFI_SSID
#define WIFI_SSID "Wokwi-GUEST"
#endif

#ifndef WIFI_PASSWORD
#define WIFI_PASSWORD ""
#endif

#define WIFI_TIMEOUT 20000

void conectarWiFi() {

  Serial.print("Conectando ao WiFi: ");
  Serial.println(WIFI_SSID);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  unsigned long inicio = millis();

  while (WiFi.status() != WL_CONNECTED) {

    delay(500);
    Serial.print(".");

    if (millis() - inicio > WIFI_TIMEOUT) {
      Serial.println();
      Serial.println("ERRO: Falha ao conectar no WiFi!");
      Serial.println("Verifique as credenciais e tente novamente.");
      while (1);
    }
  }

  Serial.println();
  Serial.println("WiFi conectado com sucesso!");
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());
  Serial.println();
}
