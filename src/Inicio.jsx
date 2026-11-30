import Cartilla from './Cartilla'
import './Inicio.css'
import grinch from './assets/grinch.jpg'
import santa from './assets/santa.jpg'
function Inicio(){
    return(
        <div className="fondo">
            <h1>Bienvenido a esta pagina, descubre todo lo que hay!</h1>
            <p>Como la pasas tu en tus navidades ere alguien alegre que te gusta compartir?! o quiza eres un grinch de la navidad que quiza no sea muy de tu agrado. Pues espero poder darte un enfoque distinto y mostrarte la alegria de la navidad</p>
            <hr />
            <h3>Quien quisieras ser!?</h3>
            <div className='cartillas'>
                <Cartilla className="cartilla1" titulo="El grinch" imagen={grinch} descripcion="Un amigo que detesta la navidad"></Cartilla>
                <Cartilla className="cartilla2" titulo="Santa" imagen={santa} descripcion="Un amigo que ama la navidad"></Cartilla>
            </div>
        </div>
    );
}
export default Inicio;