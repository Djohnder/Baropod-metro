BAROPODÓMETRO - VERSIÓN FINAL

La interfaz está basada en la segunda imagen proporcionada:
- Fondo gris muy claro.
- Encabezado de monitoreo.
- Estado del sistema.
- Botones de análisis.
- Tarjetas de presión máxima, promedio y distribución.
- Panel grande de distribución de presión.
- Panel lateral de estado de sensores.
- Balance plantar.

El mapa plantar está construido en SVG para que:
- Los dos pies mantengan su contorno.
- Cada pie tenga exactamente 16 sensores.
- Los sensores cambien de color individualmente.
- La distribución sea responsive.

Actualmente los valores son simulados.
Pulsa "Iniciar análisis" para ver los 32 sensores cambiar.

PRÓXIMO PASO:
Conectar el ESP32 por Wi-Fi/WebSocket o HTTP y sustituir la función update() por los valores reales de los 32 sensores.
