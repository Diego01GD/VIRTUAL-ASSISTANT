# Asistente Vocacional Virtual Inteligente (ITM)

Este repositorio contiene el sistema completo del **Asistente Vocacional Virtual Inteligente** diseñado para guiar a los estudiantes de la carrera de **Ingeniería en Sistemas Computacionales (ISC)** del Instituto Tecnológico de Mérida (ITM) en la elección de su especialidad (IA, Ciberseguridad o Desarrollo de Software).

---

## 1. Arquitectura del Proyecto

El sistema se compone de dos módulos principales integrados mediante una API REST:

1. **Frontend (React + Vite)**: Una interfaz moderna, ligera y responsiva que incluye un cuestionario dinámico (evaluación psicométrica/técnica) y una interfaz de chat con un **Agente Pedagógico Animado (APA)**.
2. **Backend (FastAPI)**: Un servidor local centralizado en Python encargado de procesar las solicitudes de chat mediante RAG (Generación Aumentada por Recuperación) conectándose a la base de datos vectorial **ChromaDB** y al modelo de lenguaje local **Ollama**.

---

## 2. Requisitos Previos Generales

### A. Instalar y Configurar Ollama (Inferencia del LLM)
El chatbot requiere Ollama ejecutándose de manera local en el puerto `11434` con el modelo `llama3` cargado.

1. **Instalar en Windows** (ejecutar en PowerShell como Administrador):
   ```powershell
   irm https://ollama.com/install.ps1 | iex
   ```
   *(Para macOS/Linux, visite [ollama.com/download](https://ollama.com/download))*

2. **Descargar Llama 3**:
   ```bash
   ollama pull llama3
   ```

3. **Ejecutar el modelo**:
   ```bash
   ollama run llama3
   ```

---

## 3. Estructura General del Proyecto

```
Frames/
├── backend/                # Código del servidor FastAPI (Python)
│   ├── app/                # Aplicación principal y rutas
│   └── README.md           # Guía de instalación y contratos de API del Backend
├── frontend/               # Código de la interfaz de usuario (React + Vite)
│   ├── src/                # Componentes y páginas en React
│   └── README.md           # Guía de instalación y ejecución del Frontend
├── db_vectorial/           # Base de datos vectorial persistente ChromaDB
├── Desarrollo.md           # Plan de trabajo y cronograma de entregables semanales
└── README.md               # Este archivo de documentación general
```

---

## 4. Guías de Inicio Rápido por Módulo

Para ver los detalles de instalación, ejecución y detalles específicos de cada módulo, consulte sus respectivas guías:

* 🔌 **[Documentación del Backend (FastAPI)](file:///c:/Users/kuale/OneDrive/Escritorio/Frames/backend/README.md)**
* 🎨 **[Documentación del Frontend (React)](file:///c:/Users/kuale/OneDrive/Escritorio/Frames/frontend/README.md)**
