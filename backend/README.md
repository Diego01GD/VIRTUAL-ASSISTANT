# Backend - Asistente Vocacional Virtual del ITM (FastAPI)

Este directorio contiene el backend de soporte para el Asistente Vocacional Virtual, desarrollado en **FastAPI** y estructurado como un monolito limpio. Se encarga de procesar la lógica de negocio, interactuar con la base de datos vectorial **ChromaDB** y comunicarse con el modelo de lenguaje **Ollama (Llama 3)** local.

---

## 1. Estructura del Backend

```
backend/
├── app/
│   ├── routes/
│   │   └── chat.py          # Rutas y endpoints para el chatbot (/api/chat)
│   ├── services/
│   │   └── rag_service.py   # Lógica central del flujo RAG y consulta a Ollama
│   ├── config.py            # Gestión de configuraciones globales y variables de entorno
│   ├── database.py          # Conexión persistente con ChromaDB
│   ├── main.py              # Punto de entrada de FastAPI, registro de routers y CORS
│   └── schemas.py           # Esquemas de validación de datos con Pydantic (Contratos de API)
├── requirements.txt         # Dependencias del proyecto
└── test_api.py              # Script de pruebas local para verificar endpoints
```

---

## 2. Configuración y Ejecución

### Requisitos Previos:
* Python 3.10 o superior.
* Tener el servicio de **Ollama** corriendo localmente en el puerto `11434` con el modelo `llama3` descargado (`ollama pull llama3`).
* Contar con la base de datos vectorial en `../db_vectorial` (ubicada en la raíz del proyecto).

### Pasos para Ejecutar:
1. Instale las dependencias de Python:
   ```bash
   pip install -r requirements.txt
   ```
2. Ejecute el servidor ASGI con Uvicorn:
   ```bash
   uvicorn app.main:app --reload
   ```
3. El servidor iniciará en: [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

## 3. Pruebas de API y Documentación Interactiva

FastAPI expone interfaces integradas para visualizar y probar de forma independiente los endpoints:

* **Swagger UI**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) (Permite realizar peticiones HTTP de prueba directamente desde el navegador).
* **ReDoc**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)
* **Importar en Postman**:
  1. Copie el esquema OpenAPI en formato JSON desde: [http://127.0.0.1:8000/openapi.json](http://127.0.0.1:8000/openapi.json)
  2. En Postman, haga clic en **Import** y pegue la URL o el JSON copiado. Se creará automáticamente la colección con todos los endpoints.

---

## 4. Contratos de API Establecidos

### Chatbot Vocacional (`/api/chat`)

* **Método**: `POST`
* **URL**: `http://127.0.0.1:8000/api/chat`
* **Headers**: `Content-Type: application/json`

#### Estructura del JSON de Entrada (Request Body):
```json
{
  "mensaje": "Quiero saber qué herramientas se usan en desarrollo móvil",
  "area": "desarrollo",
  "historial": [
    {
      "role": "user",
      "content": "Hola"
    },
    {
      "role": "assistant",
      "content": "¡Hola! ¿En qué puedo orientarte hoy?"
    }
  ]
}
```
* `mensaje` (string, requerido): La consulta actual.
* `area` (string, requerido): Debe ser `'desarrollo'`, `'ciberseguridad'` o `'ia'`.
* `historial` (array de objetos, opcional): Colección de mensajes previos con estructura `{ "role": string, "content": string }`.

#### Estructura del JSON de Salida (Response Body):
```json
{
  "respuesta": "### Según nuestros Datos (Teoría y Mercado):\n* Flutter\n* React Native\n\n### Consejo del Orientador (IA):\nTe sugiero aprender...",
  "area": "desarrollo",
  "estado_avatar": "talking",
  "timestamp": "2026-08-22T16:00:00.000Z"
}
```
* `respuesta` (string): La respuesta RAG estructurada bajo las reglas del sistema (en español y formateada).
* `area` (string): El área procesada.
* `estado_avatar` (string): Indica el estado de la animación (`'talking'`).
* `timestamp` (string): Marca de tiempo UTC de la respuesta.
