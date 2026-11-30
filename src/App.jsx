import './App.css'

import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Header from './Header.jsx'
import Redes from './Redes.jsx'
import Footer from './Footer.jsx';
// PAGINAS
import Inicio from './inicio.jsx'
import Carrusel from './Carrusel.jsx'
import Galeria from './Galeria.jsx'
import Estados from './Estados.jsx'
import Libre from './Libre.jsx'

function App(){
    return(
        <div className='padre'>
            <div className='header'><Header></Header></div>
            <nav className='navbar'>
                <ul>
                <li><Link to="/">INICIO</Link></li>
                <li><Link to="/carrusel">CARRUSEL</Link></li>
                <li><Link to="/galeria">GALERIA</Link></li>
                <li><Link to="/estados">ESTADOS</Link></li>
                <li><Link to="/libre">LIBRE</Link></li>
                </ul>
            </nav>
            <div className='contenido'>
                <Routes>
                <Route path="/" element={<Inicio/>}></Route>
                <Route path="/carrusel" element={<Carrusel/>}></Route>
                <Route path="/galeria" element={<Galeria/>}></Route>
                <Route path="/estados" element={<Estados/>}></Route>
                <Route path="/libre" element={<Libre/>}></Route>
                </Routes> 
            </div>
            <div className='social'><Redes></Redes></div>
            <div className="footer"><Footer></Footer></div>
        </div>
    );
}
export default App;
