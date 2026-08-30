# Plan de Desarrollo Frontend y Cronograma de Entregas Semanales

Este documento detalla el plan de trabajo, la lista de actividades específicas y el cronograma de entregas funcionales semanales para el encargado del **Diseño UX/UI y Desarrollo Frontend (Diego Tzec)** en colaboración con el encargado del **Módulo de IA/SLM y Backend (Angel López)**, para el proyecto conjunto de residencia profesional: **"Asistente Vocacional Virtual Inteligente del ITM"**.

---

## 1. Resumen y Contexto del Proyecto

El sistema tiene como objetivo principal guiar a los estudiantes de la carrera de **Ingeniería en Sistemas Computacionales (ISC)** del Instituto Tecnológico de Mérida en la elección de su módulo de especialidad (ej. *Sistemas Inteligentes / IA*, *Ciberseguridad* y *Desarrollo de Tecnologías de Software*). 

Para lograrlo, el sistema consta de dos módulos principales integrados en una interfaz web/móvil responsiva:
1. **Chatbot de Orientación Vocacional**: Un módulo interactivo fundamentado en un Modelo de Lenguaje Pequeño (SLM, como Llama 3) y una arquitectura RAG que consulta planes de estudio y perfiles de mercado laboral (NICE, EDISON, SFIA) indexados en una base de datos vectorial (ChromaDB).
2. **Cuestionario Psicométrico y Técnico**: Un cuestionario dinámico que evalúa rasgos del perfil del estudiante basándose en la **Taxonomía de Bloom**, **Escalas Likert** y el **Modelo de Personalidad RIASEC**, generando como resultado un reporte final con el **Top 3 de especialidades** recomendadas mediante cálculos de similitud (distancia coseno).

---

## 2. Stack Tecnológico de la Interfaz Web

Para garantizar la interoperabilidad en entornos operativos mixtos (Windows y Linux de los laboratorios del ITM) y evitar sobrecargas cognitivas o técnicas, se define la siguiente arquitectura para la interfaz:

* **Frontend**: React (inicializado mediante Vite para garantizar ligereza y velocidad de desarrollo).
* **Diseño Responsivo (Mobile & Desktop)**: CSS Vanilla y componentes estilizados con TailwindCSS para asegurar un diseño visual moderno, limpio, con paletas institucionales y adaptabilidad móvil.
* **Agente Pedagógico Animado (APA)**: Avatar femenino diseñado vectorialmente e integrado en el navegador mediante **Rive** (o **Lottie**), permitiendo animaciones ligeras de bajo consumo en el cliente y sincronizadas con los estados de la IA (espera, pensamiento, respuesta).
* **Capa Backend for Frontend (BFF)**: Estructura local en React para aislar, mapear y sanitizar la información de entrada/salida entre el cliente web y el backend.
* **Backend de Soporte**: Python con **FastAPI** para proveer los endpoints REST que procesan la inferencia del SLM y las consultas a ChromaDB.

---

## 3. Lista Detallada de Actividades del Frontend (Diego Tzec)

### Fase 1: Investigación y Diseño de Experiencia de Usuario (UI/UX)
* **Actividad 1.1: Definición de Arquitectura de Información**: Estructurar las secciones clave de la plataforma (Landing Page, Sección de Test/Cuestionario, Ventana de Chatbot, Panel de Resultados).
* **Actividad 1.2: Prototipado UX/UI**: Creación de los prototipos interactivos de alta fidelidad en Figma o herramientas similares, incorporando la paleta de colores institucional del ITM y tipografías legibles y modernas (ej. Inter u Outfit).
* **Actividad 1.3: Ilustración del Agente Pedagógico (APA)**: Diseño vectorial de las vistas frontal e inclinaciones del avatar femenino y mapeo de las partes móviles (ojos, cejas, boca) para su posterior rigging.

### Fase 2: Desarrollo de la Arquitectura Frontend y Maquetación
* **Actividad 2.1: Inicialización del Entorno**: Configuración del proyecto React + Vite + Tailwind, estableciendo la estructura de componentes reutilizables, ruteo básico con `react-router-dom` y configuración del repositorio Git.
* **Actividad 2.2: Maquetación Responsive**: Desarrollo HTML/CSS responsivo para que todas las vistas se adapten sin pérdida de usabilidad a pantallas de PC y dispositivos móviles.
* **Actividad 2.3: Implementación del Flujo del Test**: Construcción de los componentes interactivos del cuestionario para presentar preguntas de escala Likert y respuestas abiertas de taxonomía de Bloom secuencialmente.

### Fase 3: Animación e Integración del Avatar Vectorial (APA)
* **Actividad 3.1: Rigging e Interpolación en Rive/Lottie**: Importación del avatar y estructuración del esqueleto de huesos móviles en la herramienta de animación. Programación de estados de animación ligeros: *Idle* (espera/parpadeo), *Thinking* (pensamiento) y *Talking* (hablando).
* **Actividad 3.2: Sincronización UI-Avatar**: Programación de triggers de entrada en los controladores de React para activar las animaciones correspondientes según los eventos lógicos del sistema (ej. enviar mensaje -> trigger "Thinking"; recibir respuesta -> trigger "Talking").

### Fase 4: Consumo de Endpoints e Integración Asíncrona (Colaborativo)
* **Actividad 4.1: Diseño de APIs y Contratos**: Diseño conjunto con el desarrollador del SLM (Angel López) de los endpoints REST en FastAPI para la comunicación.
* **Actividad 4.2: Consumo Asíncrono del Chatbot**: Conexión de la vista del chatbot con el endpoint `/chat` de FastAPI para enviar texto del usuario y recibir la respuesta del SLM en tiempo real.
* **Actividad 4.3: Integración del Módulo de Recomendación**: Conexión del test finalizado con el endpoint `/evaluar` para mandar los puntajes Likert y respuestas de Bloom, recibiendo el Top 3 de especialidades con sus respectivas distancias vectoriales para renderizarlas con gráficos interactivos.

### Fase 5: Pruebas de Usabilidad, Rendimiento y Cierre
* **Actividad 5.1: Pruebas de Latencia y Latigazo en Red**: Simulación y optimización de peticiones HTTP lentas para asegurar que el avatar mantenga la animación "Thinking" mientras la IA genera el texto (Streaming de tokens si es viable).
* **Actividad 5.2: Pruebas de Usabilidad HCI**: Aplicación de encuestas basadas en el instrumento estándar **SUS (System Usability Scale)** a un grupo focal de estudiantes para cuantificar la usabilidad y empatía generada por el avatar.
* **Actividad 5.3: Cierre y Empaquetamiento**: Limpieza de código, documentación de componentes frontend y preparación de la presentación de residencia.

---

## 4. Colaboración en el Diseño de Endpoints (React <-> FastAPI)

Ambos residentes colaborarán activamente en la definición y prueba de los siguientes endpoints clave:

### 1. `/chat` (Método POST)
* **Entrada (React -> FastAPI)**:
  ```json
  {
    "mensaje": "Quiero saber qué hace un científico de datos",
    "area": "ia",
    "historial": [
      {"rol": "user", "contenido": "..."},
      {"rol": "assistant", "contenido": "..."}
    ]
  }
  ```
* **Salida (FastAPI -> React)**:
  ```json
  {
    "respuesta": "### Según nuestros Datos (Teoría y Mercado):\n* Data Scientist: Se enfoca en organizar datos...\n### Consejo del Orientador:\n* Te recomiendo aprender Python...",
    "estado_avatar": "talking"
  }
  ```

### 2. `/evaluar` (Método POST)
* **Entrada (React -> FastAPI)**:
  ```json
  {
    "respuestas_likert": {
      "pregunta_1": 5,
      "pregunta_2": 3
    },
    "respuestas_bloom": {
      "pregunta_abierta_1": "Desarrollé un algoritmo de ordenamiento en C++..."
    }
  }
  ```
* **Salida (FastAPI -> React)**:
  ```json
  {
    "diagnostico_riasec": "Investigador-Convencional",
    "top_especialidades": [
      {
        "nombre": "Sistemas Inteligentes",
        "afinidad_porcentaje": 92.5,
        "justificacion": "Tus respuestas demuestran un fuerte interés por análisis de algoritmos..."
      },
      {
        "nombre": "Desarrollo de Software",
        "afinidad_porcentaje": 81.2,
        "justificacion": "Cuentas con las bases de programación requeridas..."
      },
      {
        "nombre": "Ciberseguridad",
        "afinidad_porcentaje": 45.0,
        "justificacion": "Muestras menor inclinación hacia el análisis de riesgos informáticos..."
      }
    ]
  }
  ```

---

## 5. Cronograma Semanal de Entregables Funcionales (Agosto - Noviembre 2026)

Este cronograma establece **un entregable funcional cada semana** para asegurar el correcto seguimiento y evaluación continua de la residencia profesional.

| Semana | Periodo (2026) | Fase | Actividad Clave | Entregable Funcional (Demostrable) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | 24 Ago - 30 Ago | **Fase 1** | Configuración inicial y estructuración del repositorio. | Repositorio GitHub con proyecto React inicializado mediante Vite, estructurado en carpetas y corriendo en local (`npm run dev`). |
| **2** | 31 Ago - 06 Sep | **Fase 1** | Definición de Requerimientos y Diseño UX/UI preliminar. | Wireframes y prototipos interactivos en alta fidelidad de las 4 vistas principales (Figma). Ilustración del personaje vectorial (APA) en formato SVG. |
| **3** | 07 Sep - 13 Sep | **Fase 1** | Estructura visual de componentes base de React. | Landing Page / Bienvenida funcional y responsiva instalada con estilos Tailwind y fuentes institucionales del ITM. |
| **4** | 14 Sep - 20 Sep | **Fase 2** | Maquetación del Cuestionario Vocacional. | Pantalla de Test Vocacional responsiva en React, con lógica de navegación de preguntas y almacenamiento temporal de respuestas en el estado local. |
| **5** | 21 Sep - 27 Sep | **Fase 2** | Maquetación del Chatbot de Orientación. | Interfaz del Chatbot con contenedor de chat, burbujas de diálogo dinámicas y caja de entrada de texto estructurada. |
| **6** | 28 Sep - 04 Oct | **Fase 2** | Integración del Ruteo y Persistencia BFF. | Aplicación con navegación funcional de páginas protegidas (React Router) y simulación del flujo de respuestas desde un mock del servicio local. |
| **7** | 05 Oct - 11 Oct | **Fase 3** | Rigging y Animación Base del Avatar. | Importación del avatar en Rive y exportación del archivo `.riv` con animación básica "Idle" (respiración, parpadeo) renderizándose en React. |
| **8** | 12 Oct - 18 Oct | **Fase 3** | Desarrollo de Animaciones Complejas. | Animación del avatar para estados de "Pensamiento" (mirada arriba, duda) e inicio de "Hablando" configurada en Rive y conectada a inputs virtuales en React. |
| **9** | 19 Oct - 25 Oct | **Fase 3** | Sincronización y control de triggers de animación. | Interfaz del Chatbot en React donde al escribir y enviar un mensaje simulado, el avatar cambia a "Pensando" y luego a "Hablando". |
| **10** | 26 Oct - 01 Nov | **Fase 4** | Diseño colaborativo de Endpoints REST. | Documentación formal de contratos (Swagger/JSON Schema) de los endpoints `/chat` y `/evaluar` firmada por ambos desarrolladores. |
| **11** | 02 Nov - 08 Nov | **Fase 4** | Consumo Asíncrono del Chatbot (FastAPI). | Chatbot en React realizando peticiones asíncronas reales al backend FastAPI local para obtener respuestas contextualizadas del SLM (Llama 3). |
| **12** | 09 Nov - 15 Nov | **Fase 4** | Consumo Asíncrono del Cuestionario y Resultados. | Cuestionario en React enviando datos al endpoint `/evaluar` del backend y renderizando los resultados del Top 3 de especialidades con gráficos interactivos. |
| **13** | 16 Nov - 22 Nov | **Fase 5** | w |
| **14** | 23 Nov - 29 Nov | **Fase 5** | Pruebas SUS de Usabilidad con usuarios. | Recopilación de encuestas SUS a un grupo de control de 15 estudiantes y aplicación de ajustes de interfaz según el feedback recabado. |
| **15** | 30 Nov - 04 Dic | **Fase 5** | Documentación de desarrollo e informe de residencia. | Repositorio de producción con código limpio, readme del desarrollador con guía de instalación e informe final compilado para evaluación. |

---

## 6. Diagrama de Gantt del Cronograma Frontend

El siguiente diagrama ilustra visualmente el flujo de dependencias y duración de cada una de las fases de desarrollo programadas para la interfaz de usuario:

```mermaid
gantt
    title Cronograma de Trabajo - Frontend (Diego Tzec)
    dateFormat  YYYY-MM-DD
    axisFormat %m-%d
    
    section Fase 1: UX/UI
    Inicialización y Repositorio base    :active, w1, 2026-08-24, 7d
    Prototipos de Alta Fidelidad y APA   : w2, 2026-08-31, 7d
    Componentes Base y Landing Page      : w3, 2026-09-07, 7d
    
    section Fase 2: Front & BFF
    Vistas del Cuestionario Vocacional   : w4, 2026-09-14, 7d
    Vistas del Chatbot de Orientación    : w5, 2026-09-21, 7d
    Ruteo y Servicios Mock (BFF)        : w6, 2026-09-28, 7d
    
    section Fase 3: Animación APA
    Rigging y Animación "Idle" (Rive)    : w7, 2026-10-05, 7d
    Animación "Pensando" y "Hablando"    : w8, 2026-10-12, 7d
    Sincronización de Triggers de UI     : w9, 2026-10-19, 7d
    
    section Fase 4: Integración API
    Diseño Conjunto de API y Swagger     : w10, 2026-10-26, 7d
    Conexión de Chatbot (FastAPI/SLM)    : w11, 2026-11-02, 7d
    Conexión de Cuestionario (Resultados): w12, 2026-11-09, 7d
    
    section Fase 5: Pruebas & Docs
    Optimizaciones de Latencia y Carga   : w13, 2026-11-16, 7d
    Pruebas SUS de Usabilidad            : w14, 2026-11-23, 7d
    Cierre de Proyecto e Informe Final   : w15, 2026-11-30, 7d
```

---

## 7. Plan de Verificación y Criterios de Aceptación Semanales

Para dar por cumplida cada semana, los entregables deben ser verificados bajo los siguientes criterios:
1. **Compilación Correcta**: El código no debe generar warnings ni errores en la consola del navegador durante su ejecución local.
2. **Estilo Responsivo**: El contenido debe adaptarse de forma fluida a pantallas desktop (1080p) y móviles (anchos típicos de 375px a 420px).
3. **Control del Repositorio**: Cada entrega semanal debe contar con un tag de Git y un pull request documentando el avance.
4. **Validación SUS**: La plataforma deberá alcanzar una puntuación promedio superior a los **70 puntos** en la escala SUS durante las pruebas de la semana 14 para considerarse apta para producción académica.