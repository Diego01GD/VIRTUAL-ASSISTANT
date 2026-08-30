from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import chat

app = FastAPI(
    title="Asistente Vocacional Virtual del ITM - API Backend",
    description=(
        "Servicio API para la orientación vocacional inteligente de los estudiantes del ITM. "
        "Provee endpoints para el chatbot RAG (recuperación de marcos teóricos y mercado) "
        "y próximamente para la evaluación técnica-psicométrica."
    ),
    version="1.0.0"
)

# Configuración de CORS para permitir la conexión desde el Frontend en React (u otros clientes locales)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Para entornos locales, se permite cualquier origen
    allow_credentials=True,
    allow_methods=["*"],  # Permitir GET, POST, OPTIONS, etc.
    allow_headers=["*"],  # Permitir cualquier header
)

# Registro de routers de la API
# Todas las rutas del chatbot se agruparán bajo el prefijo /api
app.include_router(chat.router, prefix="/api")

@app.get("/", tags=["Estado"])
async def root():
    """
    Ruta raíz para verificar la salud o conexión inicial con la API.
    """
    return {
        "status": "online",
        "mensaje": "Servidor del Asistente Vocacional Virtual del ITM ejecutándose exitosamente.",
        "version": "1.0.0",
        "docs_url": "/docs"
    }

@app.get("/health", tags=["Estado"])
async def health_check():
    """
    Endpoint para validaciones del sistema o pipelines de despliegue.
    """
    # Aquí se podrían agregar validaciones de conexión con ChromaDB si fuera crítico.
    return {"status": "healthy"}
