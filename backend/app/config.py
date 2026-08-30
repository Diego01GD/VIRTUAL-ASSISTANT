import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # Rutas por defecto basadas en la ubicación de este archivo
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    # Ruta absoluta hacia db_vectorial en la raíz del proyecto
    CHROMA_DB_PATH: str = os.path.abspath(os.path.join(BASE_DIR, "../db_vectorial"))
    
    # Ruta base para guardar los archivos de respuestas de texto (.txt)
    RESPUESTAS_BASE_DIR: str = os.path.abspath(os.path.join(BASE_DIR, ".."))
    
    # Configuración de Ollama
    OLLAMA_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()
