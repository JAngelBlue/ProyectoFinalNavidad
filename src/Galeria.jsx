import './Galeria.css'
import Cartilla from './Cartilla'

import Jack from './assets/jack.jpeg'
import Shrek from './assets/shrek.jpeg'
import Snoopy from './assets/snoopy.jpeg'
import Angelito from './assets/angelito.jpg'
import Grinch from './assets/elGrinch.jpg'

function Galeria(){
    return(
        <div className="fondo">
            <h1>Acompañame a ver las peliculas mas interesantes para ver en esta navidad!!</h1>
            <p>Acompaña con su paneton y chocolatada</p>
            <div className="galeria">
                <div className="imagen1"><Cartilla titulo="Mi Pobre angelito" imagen={Angelito} descripcion="Un niño olvidado en casa por accidente debe defender su hogar de dos ladrones torpes usando trampas ingeniosas."></Cartilla></div>
                <div className="imagen2"><Cartilla titulo="El extraño mundo de Jack" imagen={Jack} descripcion="El rey de Halloween descubre la Ciudad de la Navidad e intenta hacerse cargo de la festividad, causando un caos musical."></Cartilla></div>
                <div className="imagen3"><Cartilla titulo="Shrek: Ogrorosa la Navidad" imagen={Shrek} descripcion=" Shrek intenta celebrar una Navidad tranquila con su familia, pero sus amigos invaden su pantano y arruinan sus planes."></Cartilla></div>
                <div className="imagen4"><Cartilla titulo="La Navidad de Charlie Brown" imagen={Snoopy} descripcion="Charlie Brown y Snoopy buscan el verdadero significado de la Navidad mientras organizan la obra escolar con un pequeño árbol."></Cartilla></div>
                <div className="imagen5"><Cartilla titulo="El Grinch" imagen={Grinch} descripcion="Una criatura gruñona que odia las fiestas planea robar todos los regalos y adornos para arruinar la Navidad de Villa Quién."></Cartilla></div>
            </div>
        </div>
    );
}
export default Galeria;
