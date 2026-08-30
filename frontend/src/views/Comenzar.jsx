import { NavLink, useNavigate } from 'react-router-dom';
import apaImg2 from '../assets/Group37.png';

export default function Comenzar() {
  const navigate = useNavigate();

  return (

    <>

      <section className='header'>
        <div className="li">
          <NavLink to="/">
            <div className="logo-circle"></div>
          </NavLink>
        </div>

        <div>
          <div className="title">
            {/* <h1>Home</h1> */}
          </div>
        </div>

        <div className="ld">
          <div className="icon-circle"></div>
        </div>
      </section>
    
      <section className='content2'>
        <div className="parte1">
          <button>CHATBOT</button>
        </div>

        <div className="parte2">
          <div className='apaImg'>
            <img src={apaImg2} alt="APA" />
          </div>
        </div>

        <div className="parte3">
          <button>TEST</button>
        </div>
      </section>
    </>
  );
}
