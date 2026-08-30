import { useState } from 'react';

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "¿Qué es exactamente esta plataforma?",
      answer: "Es un asistente virtual vocacional interactivo que funciona mediante un Modelo de Lenguaje Pequeño (SLM) y una arquitectura de Generación Aumentada por Recuperación (RAG) para ofrecerte orientación académica estructurada."
    },
    {
      question: "¿Para quién está diseñada esta herramienta?",
      answer: "El sistema está diseñado y delimitado exclusivamente para los estudiantes de la carrera de Ingeniería en Sistemas Computacionales del Instituto Tecnológico de Mérida que están en proceso de elegir su módulo de especialidad."
    },
    {
      question: "¿Cómo genera el sistema las recomendaciones?",
      answer: "Mediante un cuestionario interactivo y un módulo conversacional, la inteligencia artificial evalúa tu perfil basándose en modelos psicométricos (como RIASEC) y estándares del mercado laboral tecnológico (como NICE y EDISON). Al finalizar, calcula la similitud semántica y te presenta un informe con las 3 especialidades más afines a ti."
    },
    {
      question: "¿Cuál es la función del avatar en la pantalla?",
      answer: "Es un Agente Pedagógico Animado (APA) diseñado bajo principios de Interacción Humano-Computadora (HCI). Su propósito es reducir la fatiga visual y la carga cognitiva al consumir información técnica, acompañándote de manera fluida y dinámica durante tu proceso de autodescubrimiento profesional."
    }
  ];

  return (
    <div className="faq-container">
      <header className="faq-header">
        <h1>Preguntas Frecuentes</h1>
        <p>Encuentra respuestas sobre el funcionamiento, la metodología y la tecnología detrás de Pathify.</p>
      </header>

      <div className="faq-accordion">
        {faqData.map((item, index) => {
          const isOpen = activeIndex === index;
          return (
            <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button 
                className="faq-question" 
                onClick={() => toggleIndex(index)} 
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <svg 
                  className="faq-chevron" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div 
                className="faq-answer-wrapper" 
                style={{ maxHeight: isOpen ? '250px' : '0' }}
              >
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

