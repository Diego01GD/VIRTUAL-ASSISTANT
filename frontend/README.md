# Frontend - Asistente Vocacional Virtual del ITM (React + Vite)

Este directorio contiene la interfaz de usuario web del Asistente Vocacional Virtual para los estudiantes del ITM, desarrollada en **React** e inicializada mediante **Vite** para una experiencia ultraligera.

---

## 1. Tecnologías y Librerías Utilizadas

* **Vite + React (JS)**: Framework y runtime para la interfaz de usuario.
* **TailwindCSS / Vanilla CSS**: Para una maquetación responsiva alineada al diseño institucional (incluyendo el diseño oscuro y los círculos decorativos del mockup).
* **React Router DOM (`react-router-dom`)**: Para gestionar las rutas y navegación de la plataforma.
* **Lucide React (`lucide-react`)**: Colección de iconos vectoriales limpios.

---

## 2. Estructura de Vistas y Componentes

La interfaz está dividida en las siguientes vistas principales:

* **`src/layouts/LandingLayout.jsx`**: Layout compartido para las páginas informativas del proyecto que incluye el encabezado común.
* **`src/components/Header.jsx`**: Barra de navegación superior con el logo institucional (círculo rosa sólido) y enlaces de navegación interactivos (`NavLink`).
* **`src/views/Home.jsx`**: Vista de inicio (Landing Page) que muestra la propuesta de valor del asistente y un botón llamativo para comenzar.
* **`src/views/About.jsx`**: Sección informativa "Nosotros" con detalles del proyecto de residencia profesional.
* **`src/views/Faq.jsx`**: Listado de preguntas frecuentes.
* **`src/views/Comenzar.jsx`**: Vista de selección donde el estudiante elige entre iniciar el **Chatbot** de orientación o tomar el **Test Psicométrico**.

---

## 3. Configuración y Ejecución en Local

### Requisitos Previos:
* Tener **Node.js** instalado (versión 18 o superior recomendada).

### Pasos para Ejecutar:

1. Navegue al directorio del frontend:
   ```bash
   cd frontend
   ```
2. Instale los módulos de Node:
   ```bash
   npm install
   ```
3. Ejecute el servidor de desarrollo en local:
   ```bash
   npm run dev
   ```
4. Abra su navegador en la dirección indicada por la consola (normalmente [http://localhost:5173](http://localhost:5173)).

---

## 4. Integración con el Backend

El frontend consume los servicios expuestos por la API de FastAPI corriendo localmente en el puerto `8000`:
* URL base de la API: `http://127.0.0.1:8000/api`

### Endpoints Consumidos:
1. **`/chat` (POST)**:
   * Envía la consulta actual del estudiante, el área seleccionada (`ia`, `ciberseguridad`, `desarrollo`) y el historial conversacional.
   * Recibe la respuesta del asistente vocacional (que se renderiza en formato Markdown) y el estado sugerido para las animaciones del avatar (`talking`).
