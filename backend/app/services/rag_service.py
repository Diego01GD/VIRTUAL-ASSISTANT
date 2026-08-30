import os
import datetime
import ollama
from app.config import settings
from app.database import db_manager

class RAGService:
    def __init__(self):
        # Crear cliente específico de Ollama apuntando al host configurado
        self.ollama_client = ollama.Client(host=settings.OLLAMA_URL)

    def translate_to_english(self, text: str) -> str:
        """
        Traduce el texto del estudiante al inglés para optimizar la consulta en ChromaDB.
        """
        try:
            prompt_traduccion = f"Translate the following text to English. Respond ONLY with the translation, no quotes, no introductions, no extra text: {text}"
            res = self.ollama_client.chat(
                model=settings.OLLAMA_MODEL, 
                messages=[{'role': 'user', 'content': prompt_traduccion}]
            )
            translation = res['message']['content'].strip()
            # En caso de que devuelva vacío por algún motivo, retornar original
            return translation if translation else text
        except Exception as e:
            print(f"[RAGService] Error al traducir consulta: {e}")
            return text

    def query_context(self, query_english: str, area: str) -> str:
        """
        Realiza consultas semánticas en ChromaDB para recopilar contexto teórico y práctico.
        """
        contexto = ""
        try:
            # Obtener las colecciones de ChromaDB
            col_marcos = db_manager.get_collection("marcos_referencia")
            col_mercado = db_manager.get_collection("mercado_laboral")

            # Consultar colección de marcos de referencia
            res_marcos = col_marcos.query(
                query_texts=[query_english],
                n_results=5,
                where={"area": area},
                include=["documents"]
            )

            # Consultar colección de mercado laboral
            res_mercado = col_mercado.query(
                query_texts=[query_english],
                n_results=5,
                where={"area": area},
                include=["documents"]
            )

            # Procesar marcos
            if res_marcos and res_marcos.get('documents') and len(res_marcos['documents'][0]) > 0:
                contexto += "--- DATOS TEÓRICOS (MARCOS DE REFERENCIA) ---\n"
                for doc in res_marcos['documents'][0]:
                    contexto += f"{doc}\n"

            # Procesar mercado laboral
            if res_mercado and res_mercado.get('documents') and len(res_mercado['documents'][0]) > 0:
                contexto += "\n--- DATOS DE MERCADO LABORAL (STACK OVERFLOW 2024) ---\n"
                for doc in res_mercado['documents'][0]:
                    contexto += f"{doc}\n"

        except Exception as e:
            print(f"[RAGService] Error al consultar ChromaDB: {e}")
            contexto = ""

        return contexto

    def save_response_log(self, original_query: str, english_query: str, area: str, response: str, context: str):
        """
        Guarda la conversación en un archivo de texto plano como log persistente local (Notebook parity).
        """
        try:
            timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
            folder_path = os.path.join(settings.RESPUESTAS_BASE_DIR, f"respuestas_{area}")
            os.makedirs(folder_path, exist_ok=True)
            
            file_name = f"respuesta_{area}_{timestamp}.txt"
            full_path = os.path.join(folder_path, file_name)

            with open(full_path, "w", encoding="utf-8") as f:
                f.write(f"Pregunta Original: {original_query}\n")
                f.write(f"Pregunta Traducida: {english_query}\n")
                f.write(f"Área: {area.upper()}\n")
                f.write("-" * 40 + "\n")
                f.write(response)
                f.write("\n" + "-" * 40 + "\n")
                f.write(f"Contexto Recuperado:\n{context}")

            print(f"[RAGService] Respuesta guardada exitosamente en: {full_path}")
        except Exception as e:
            print(f"[RAGService] Error al guardar el archivo de log txt: {e}")

    def generate_response(self, query: str, area: str, historial: list = None) -> str:
        """
        Orquesta el flujo RAG completo: traduce la pregunta, obtiene contexto y genera respuesta final con Ollama.
        """
        # 1. Traducir la pregunta
        query_english = self.translate_to_english(query)
        print(f"[RAGService] Consulta original: '{query}' -> Búsqueda vectorial: '{query_english}'")

        # 2. Consultar ChromaDB
        contexto_recuperado = self.query_context(query_english, area)

        # Si no se encuentra contexto en absoluto
        if not contexto_recuperado.strip():
            # Aún así queremos que la IA le oriente que no encontró registros pero dando consejos
            contexto_recuperado = "No se encontraron registros específicos en la base de datos."

        # 3. Construir el prompt del sistema con las reglas
        prompt_sistema = f"""Eres un orientador vocacional experto en tecnología del tec. 
Tu objetivo es responder la duda del estudiante usando la información de referencia, pero puedes dar consejos adicionales de tu experiencia si la referencia es insuficiente.

<REGLAS_INQUEBRANTABLES>
1. IDIOMA: DEBES RESPONDER 100% EN ESPAÑOL. Incluso si la pregunta del usuario o la información de referencia están en inglés, tu respuesta FINAL y absoluta debe ser en ESPAÑOL. Esta regla no tiene excepciones.
2. INTERPRETACIÓN: La información de referencia tiene dos partes: teoría de competencias y datos de mercado (salarios/tecnologías). Sintetiza ambas si es posible.
3. VERACIDAD Y TRANSPARENCIA: Nunca mezcles los datos de la base de datos con tu propio conocimiento. Debes separarlos estrictamente.
</REGLAS_INQUEBRANTABLES>

<REGLAS_DE_FORMATO>
DEBES estructurar tu respuesta ESTRICTAMENTE en dos secciones usando viñetas. Nunca redactes párrafos de más de 3 líneas. Si mencionas un salario o tecnología, ponlo en **negritas**:

### Según nuestros Datos (Teoría y Mercado):
(Aquí resume ÚNICAMENTE lo que encuentres en la INFORMACIÓN DE REFERENCIA. Si la base de datos no tiene información útil para la pregunta, escribe literalmente: "Nuestra base de datos no tiene información específica sobre esto.")

### Consejo del Orientador (IA):
(Aquí usa tu conocimiento técnico general para darle un consejo útil, mencionar herramientas, lenguajes o certificaciones reales que le sirvan en la industria, aclarando que es una sugerencia tuya).
</REGLAS_DE_FORMATO>

INFORMACIÓN DE REFERENCIA:
{contexto_recuperado}
"""

        # 4. Formatear la cola de mensajes
        messages = [{'role': 'system', 'content': prompt_sistema}]
        
        if historial:
            for msg in historial:
                messages.append({'role': msg.role, 'content': msg.content})

        # Añadir mensaje actual
        messages.append({'role': 'user', 'content': query})

        # 5. Consultar a Ollama
        try:
            response_ia = self.ollama_client.chat(
                model=settings.OLLAMA_MODEL, 
                messages=messages
            )
            respuesta_texto = response_ia['message']['content']
        except Exception as e:
            print(f"[RAGService] Error en llamada a Ollama: {e}")
            respuesta_texto = f"Disculpa, ocurrió un error al procesar tu solicitud con el modelo de lenguaje: {str(e)}"

        # 6. Guardar log persistente local
        self.save_response_log(query, query_english, area, respuesta_texto, contexto_recuperado)

        return respuesta_texto

# Instancia global del servicio RAG
rag_service = RAGService()
