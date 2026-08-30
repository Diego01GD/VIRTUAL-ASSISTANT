import { PencilSparkles, Brain, Sigma } from 'lucide-react';

export default function About() {
  return (
    <div className="about-container">
      <section className="about-hero">
        <div className="about-hero-text">
          <h1>Sobre Nosotros</h1>
          {/* <h2>Desarrollando la brújula vocacional del futuro</h2> */}
          <p>
            <br />
            Somos estudiantes de la carrera de <strong>Ingeniería en Sistemas Computacionales</strong> del 
            <strong> Instituto Tecnológico de Mérida (ITM)</strong>. Nuestro equipo, conformado por 
            Diego Alejandro Tzec Ku y Angel Josue Lopez Castilla, ha unido fuerzas para desarrollar una 
            plataforma de orientación vocacional inteligente.
          </p>
          <p>
            Entendemos de primera mano el "dilema digital" y la sobrecarga de información que enfrentan 
            nuestros compañeros al momento de decidir su especialidad. Por ello, hemos diseñado un 
            ecosistema que combina <strong>Modelos de Lenguaje Pequeños (SLM)</strong>, algoritmos de recomendación 
            y un diseño de interfaces centrado en el usuario. Nuestra misión es ofrecer una brújula tecnológica 
            precisa y empática que traduzca el ruido digital en certidumbre vocacional, ayudándote a tomar decisiones 
            informadas sobre tu futuro profesional.
          </p>
        </div>
        
        <div className="about-hero-graphic">
          <div className="about-illustration-placeholder">
            <div className="placeholder-art">
              <svg viewBox="0 0 100 100" className="tech-compass">
                <circle cx="50" cy="50" r="45" stroke="var(--accent)" strokeWidth="1" fill="none" opacity="0.3" />
                <circle cx="50" cy="50" r="30" stroke="var(--accent)" strokeWidth="0.5" fill="none" opacity="0.2" />
                <path d="M 50 15 L 60 45 L 90 50 L 60 55 L 50 85 L 40 55 L 10 50 L 40 45 Z" fill="url(#compass-gradient)" />
                <defs>
                  <linearGradient id="compass-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff2163" />
                    <stop offset="100%" stopColor="#aa3bff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            {/* <span className="placeholder-label">Recomendación: Ilustración de Brújula Digital / Panel SLM</span> */}
          </div>
        </div>
      </section>

      <section className="about-pillars">
        <h3 className="section-title">Nuestra Propuesta de Valor</h3>
        <div className="about-pillars-grid">
          <div className="pillar-card">
            <Brain color='var(--accent)' size={45} />
            {/* <div className="pillar-icon">🧠</div> */}
            <h4>Modelos de Lenguaje</h4>
            <p>
              Procesamiento de lenguaje natural local y eficiente que interactúa de manera inteligente sin depender de grandes servidores, garantizando privacidad y rapidez.
            </p>
          </div>
          <div className="pillar-card">
            <Sigma color='var(--accent)' size={45} />
            {/* <div className="pillar-icon">🎯</div> */}
            <h4>Algoritmos Adaptados</h4>
            <p>
              Algoritmos matemáticos adaptados que alinean tus intereses y habilidades con la especialidad tecnológica idónea para ti.
            </p>
          </div>
          <div className="pillar-card">
            <PencilSparkles color="var(--accent)" size={40} />
            {/* <div className="pillar-icon">🤝</div> */}
            <h4>Diseño Empático</h4>
            <p>
              Interfaces intuitivas y agradables pensadas por estudiantes para estudiantes, reduciendo la fatiga de los tests tradicionales.
            </p>
          </div>
        </div>
      </section>

      <section className="about-team">
        <h3 className="section-title">El Equipo Detrás del Proyecto</h3>
        <p className="team-intro">Estudiantes de Ingeniería del ITM dedicados a resolver la incertidumbre vocacional en tecnología.</p>
        
        <div className="about-team-grid">
          {/* Team Member 1 */}
          <div className="team-card">
            <div className="team-avatar-placeholder">
              <div className="avatar-empty">
                <span className="avatar-initials">DA</span>
                <span className="recomended-note">Recomendado: Retrato profesional o Avatar anime de Diego</span>
              </div>
            </div>
            <h4>Diego Alejandro Tzec Ku</h4>
            <span className="team-role">Co-Fundador & Diseñador UI/UX</span>
            <span className="team-tag">Sistemas Computacionales ITM</span>

            <div className='sn-zone'>
              <a href="https://github.com/Diego01GD" target='_blank'>
                <svg aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M5.315 2.1c.791 -.113 1.9 .145 3.333 .966l.272 .161l.16 .1l.397 -.083a13.3 13.3 0 0 1 4.59 -.08l.456 .08l.396 .083l.161 -.1c1.385 -.84 2.487 -1.17 3.322 -1.148l.164 .008l.147 .017l.076 .014l.05 .011l.144 .047a1 1 0 0 1 .53 .514a5.2 5.2 0 0 1 .397 2.91l-.047 .267l-.046 .196l.123 .163c.574 .795 .93 1.728 1.03 2.707l.023 .295l.007 .272c0 3.855 -1.659 5.883 -4.644 6.68l-.245 .061l-.132 .029l.014 .161l.008 .157l.004 .365l-.002 .213l-.003 3.834a1 1 0 0 1 -.883 .993l-.117 .007h-6a1 1 0 0 1 -.993 -.883l-.007 -.117v-.734c-1.818 .26 -3.03 -.424 -4.11 -1.878l-.535 -.766c-.28 -.396 -.455 -.579 -.589 -.644l-.048 -.019a1 1 0 0 1 .564 -1.918c.642 .188 1.074 .568 1.57 1.239l.538 .769c.76 1.079 1.36 1.459 2.609 1.191l.001 -.678l-.018 -.168a5.03 5.03 0 0 1 -.021 -.824l.017 -.185l.019 -.12l-.108 -.024c-2.976 -.71 -4.703 -2.573 -4.875 -6.139l-.01 -.31l-.004 -.292a5.6 5.6 0 0 1 .908 -3.051l.152 -.222l.122 -.163l-.045 -.196a5.2 5.2 0 0 1 .145 -2.642l.1 -.282l.106 -.253a1 1 0 0 1 .529 -.514l.144 -.047l.154 -.03z" />
                </svg>
              </a>

              <a href="https://www.facebook.com/diegotzecku" target="_blank">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18 2a1 1 0 0 1 .993 .883l.007 .117v4a1 1 0 0 1 -.883 .993l-.117 .007h-3v1h3a1 1 0 0 1 .991 1.131l-.02 .112l-1 4a1 1 0 0 1 -.858 .75l-.113 .007h-2v6a1 1 0 0 1 -.883 .993l-.117 .007h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-6h-2a1 1 0 0 1 -.993 -.883l-.007 -.117v-4a1 1 0 0 1 .883 -.993l.117 -.007h2v-1a6 6 0 0 1 5.775 -5.996l.225 -.004h3z" />
                </svg>
              </a>

              <a href="https://www.linkedin.com/in/diego-tzec-ku-529938259" target="_blank">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                  <path d="M8 11l0 5" />
                  <path d="M8 8l0 .01" />
                  <path d="M12 16l0 -5" />
                  <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                </svg>
              </a>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="team-card">
            <div className="team-avatar-placeholder">
              <div className="avatar-empty">
                <span className="avatar-initials">AL</span>
                <span className="recomended-note">Recomendado: Retrato profesional o Avatar anime de Angel</span>
              </div>
            </div>
            <h4>Angel Josue Lopez Castilla</h4>
            <span className="team-role">Co-Fundador & Ingeniero de IA</span>
            <span className="team-tag">Sistemas Computacionales ITM</span>

            <div className='sn-zone'>
              <a href="https://github.com/Diego01GD" target='_blank'>
                <svg aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M5.315 2.1c.791 -.113 1.9 .145 3.333 .966l.272 .161l.16 .1l.397 -.083a13.3 13.3 0 0 1 4.59 -.08l.456 .08l.396 .083l.161 -.1c1.385 -.84 2.487 -1.17 3.322 -1.148l.164 .008l.147 .017l.076 .014l.05 .011l.144 .047a1 1 0 0 1 .53 .514a5.2 5.2 0 0 1 .397 2.91l-.047 .267l-.046 .196l.123 .163c.574 .795 .93 1.728 1.03 2.707l.023 .295l.007 .272c0 3.855 -1.659 5.883 -4.644 6.68l-.245 .061l-.132 .029l.014 .161l.008 .157l.004 .365l-.002 .213l-.003 3.834a1 1 0 0 1 -.883 .993l-.117 .007h-6a1 1 0 0 1 -.993 -.883l-.007 -.117v-.734c-1.818 .26 -3.03 -.424 -4.11 -1.878l-.535 -.766c-.28 -.396 -.455 -.579 -.589 -.644l-.048 -.019a1 1 0 0 1 .564 -1.918c.642 .188 1.074 .568 1.57 1.239l.538 .769c.76 1.079 1.36 1.459 2.609 1.191l.001 -.678l-.018 -.168a5.03 5.03 0 0 1 -.021 -.824l.017 -.185l.019 -.12l-.108 -.024c-2.976 -.71 -4.703 -2.573 -4.875 -6.139l-.01 -.31l-.004 -.292a5.6 5.6 0 0 1 .908 -3.051l.152 -.222l.122 -.163l-.045 -.196a5.2 5.2 0 0 1 .145 -2.642l.1 -.282l.106 -.253a1 1 0 0 1 .529 -.514l.144 -.047l.154 -.03z" />
                </svg>
              </a>

              <a href="https://www.facebook.com/diegotzecku" target="_blank">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18 2a1 1 0 0 1 .993 .883l.007 .117v4a1 1 0 0 1 -.883 .993l-.117 .007h-3v1h3a1 1 0 0 1 .991 1.131l-.02 .112l-1 4a1 1 0 0 1 -.858 .75l-.113 .007h-2v6a1 1 0 0 1 -.883 .993l-.117 .007h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-6h-2a1 1 0 0 1 -.993 -.883l-.007 -.117v-4a1 1 0 0 1 .883 -.993l.117 -.007h2v-1a6 6 0 0 1 5.775 -5.996l.225 -.004h3z" />
                </svg>
              </a>

              <a href="https://www.linkedin.com/in/diego-tzec-ku-529938259" target="_blank">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                  <path d="M8 11l0 5" />
                  <path d="M8 8l0 .01" />
                  <path d="M12 16l0 -5" />
                  <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

