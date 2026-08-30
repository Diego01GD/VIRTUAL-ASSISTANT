import { Routes, Route } from 'react-router-dom';
import LandingLayout from './layouts/LandingLayout';
import Home from './views/Home';
import About from './views/About';
import Faq from './views/Faq';
import Comenzar from './views/Comenzar';
import './App.css';


function App() {
  return (
    <Routes>
      {/* Grupo de rutas que comparten el LandingLayout (con Header) */}
      <Route element={<LandingLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/faq" element={<Faq />} />
      </Route>

      {/* Ruta independiente para la App/Chatbot (sin Header de la landing) */}
      <Route path="/comenzar" element={<Comenzar />} />
    </Routes>
  );
}

export default App;
