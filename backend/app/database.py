import chromadb
from app.config import settings

class DatabaseManager:
    def __init__(self):
        # Inicializa el cliente persistente usando la ruta de la configuración
        self._client = chromadb.PersistentClient(path=settings.CHROMA_DB_PATH)

    @property
    def client(self):
        return self._client

    def get_collection(self, name: str):
        """
        Obtiene una colección existente de ChromaDB.
        """
        return self._client.get_collection(name=name)

# Instancia global del administrador de base de datos
db_manager = DatabaseManager()
