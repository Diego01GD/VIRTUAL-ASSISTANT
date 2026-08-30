import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <section className="header">
      <div className='li'>
        <NavLink to="/">
          <div className="logo-circle"></div>
        </NavLink>
      </div>

      <div className='navbar'>
        <ul className='menu'>
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/nosotros">Nosotros</NavLink></li>
          <li><NavLink to="/faq">FaQ</NavLink></li>
        </ul>
      </div>

      <div className="ld"></div>
    </section>
  );
}
