from fastapi import APIRouter, HTTPException, status
from app.schemas import ChatRequest, ChatResponse
from app.services.rag_service import rag_service

router = APIRouter(
    prefix="/chat",
    tags=["Chatbot Orientador"]
)

@router.post(
    "", 
    response_model=ChatResponse, 
    status_code=status.HTTP_200_OK,
    summary="Consultar al chatbot RAG",
    description="Procesa una pregunta del estudiante para el chatbot vocacional utilizando RAG sobre ChromaDB y Ollama."
)
async def chat_interaction(payload: ChatRequest):
    """
    Endpoint para interactuar con el chatbot de orientación vocacional.
    Recibe la pregunta, el área de interés y el historial previo de conversación.
    """
    # Validar área permitida
    area_normalizada = payload.area.strip().lower()
    if area_normalizada not in ["ciberseguridad", "desarrollo", "ia"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Área '{payload.area}' no válida. Debe ser 'ciberseguridad', 'desarrollo' o 'ia'."
        )

    try:
        # Generar respuesta usando el servicio RAG
        respuesta_ia = rag_service.generate_response(
            query=payload.mensaje,
            area=area_normalizada,
            historial=payload.historial
        )
        
        # Construir y retornar la respuesta
        return ChatResponse(
            respuesta=respuesta_ia,
            area=area_normalizada,
            estado_avatar="talking"  # Diego usará esto en React para animar el avatar
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error interno del servidor al procesar la respuesta: {str(e)}"
        )
