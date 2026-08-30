from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Message(BaseModel):
    role: str = Field(
        ..., 
        description="El rol del emisor del mensaje (user, assistant, system)", 
        examples=["user", "assistant"]
    )
    content: str = Field(
        ..., 
        description="El contenido de texto del mensaje", 
        examples=["Hola, ¿qué hace un programador de software?"]
    )

class ChatRequest(BaseModel):
    mensaje: str = Field(
        ..., 
        description="La consulta o pregunta del estudiante para el orientador",
        examples=["¿Qué herramientas se usan en desarrollo móvil?"]
    )
    area: str = Field(
        ..., 
        description="El área tecnológica seleccionada (ciberseguridad, desarrollo, ia)",
        examples=["desarrollo"]
    )
    historial: Optional[List[Message]] = Field(
        default_factory=list, 
        description="Lista de mensajes anteriores de la conversación para mantener el contexto"
    )

class ChatResponse(BaseModel):
    respuesta: str = Field(
        ..., 
        description="La respuesta generada por el Asistente Vocacional basada en RAG, estructurada y en español"
    )
    area: str = Field(
        ..., 
        description="El área tecnológica a la que pertenece la consulta"
    )
    estado_avatar: str = Field(
        default="talking", 
        description="El estado sugerido para la animación del avatar (thinking, talking, idle)"
    )
    timestamp: datetime = Field(
        default_factory=datetime.utcnow, 
        description="Fecha y hora de generación de la respuesta en formato UTC"
    )
