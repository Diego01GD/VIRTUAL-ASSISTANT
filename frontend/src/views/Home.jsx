import { useNavigate } from 'react-router-dom';
import apaImg from '../assets/Group4.png';

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className='content home-content'>
      <div className='part1'>
        <h2>Tu futuro no <br /> debe ser al azar</h2>
        <h3>Una plataforma para alinearte con tu <br /> carrera ideal, eliminando la fatiga de <br /> los tests tradicionales.</h3>
        <button className="cta-button" onClick={() => navigate('/comenzar')}>
          Comenzar
        </button>
      </div>

      <div className="part2">
        <div className="image-wrapper">
          <img src={apaImg} alt="Agente Pedagógico Animado (APA)" />
        </div>
      </div>

      <div className="bottom-semicircle"></div>
    </section>
  );
}
