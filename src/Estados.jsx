import { useState } from 'react';
import './Estados.css';

import Jack from './assets/jack.jpeg';
import Shrek from './assets/shrek.jpeg';
import Snoopy from './assets/snoopy.jpeg';
import Angelito from './assets/angelito.jpg';
import Grinch from './assets/elGrinch.jpg';

function Estados() {
    // Un estado numérico (del 0 al 10) para cada película
    const [puntosAngelito, setPuntosAngelito] = useState(5);
    const [puntosJack, setPuntosJack] = useState(5);
    const [puntosShrek, setPuntosShrek] = useState(5);
    const [puntosSnoopy, setPuntosSnoopy] = useState(5);
    const [puntosGrinch, setPuntosGrinch] = useState(5);

    // Suma total de todos los votos
    const totalPuntos = puntosAngelito + puntosJack + puntosShrek + puntosSnoopy + puntosGrinch;

    return (
        <div className="fondo-estados">
            <h1>⭐ Califica tus Películas Navideñas ⭐</h1>
            <p>Dale tu puntuación del 0 al 10 a las películas de la galería</p>

            <div className="grilla-votos">
                {/* 1. Mi Pobre Angelito */}
                <div className="tarjeta-voto">
                    <img src={Angelito} alt="Mi Pobre Angelito" />
                    <h3>Mi Pobre Angelito</h3>
                    <div className="puntuacion">⭐ {puntosAngelito} / 10</div>
                    <div className="botones-voto">
                        <button onClick={() => puntosAngelito > 0 && setPuntosAngelito(puntosAngelito - 1)} className="btn-menos">-1</button>
                        <button onClick={() => puntosAngelito < 10 && setPuntosAngelito(puntosAngelito + 1)} className="btn-mas">+1</button>
                    </div>
                </div>

                {/* 2. El extraño mundo de Jack */}
                <div className="tarjeta-voto">
                    <img src={Jack} alt="El extraño mundo de Jack" />
                    <h3>El extraño mundo de Jack</h3>
                    <div className="puntuacion">⭐ {puntosJack} / 10</div>
                    <div className="botones-voto">
                        <button onClick={() => puntosJack > 0 && setPuntosJack(puntosJack - 1)} className="btn-menos">-1</button>
                        <button onClick={() => puntosJack < 10 && setPuntosJack(puntosJack + 1)} className="btn-mas">+1</button>
                    </div>
                </div>

                {/* 3. Shrek: Ogrorosa la Navidad */}
                <div className="tarjeta-voto">
                    <img src={Shrek} alt="Shrek" />
                    <h3>Shrek: Ogrorosa la Navidad</h3>
                    <div className="puntuacion">⭐ {puntosShrek} / 10</div>
                    <div className="botones-voto">
                        <button onClick={() => puntosShrek > 0 && setPuntosShrek(puntosShrek - 1)} className="btn-menos">-1</button>
                        <button onClick={() => puntosShrek < 10 && setPuntosShrek(puntosShrek + 1)} className="btn-mas">+1</button>
                    </div>
                </div>

                {/* 4. La Navidad de Charlie Brown */}
                <div className="tarjeta-voto">
                    <img src={Snoopy} alt="Charlie Brown" />
                    <h3>Navidad de Charlie Brown</h3>
                    <div className="puntuacion">⭐ {puntosSnoopy} / 10</div>
                    <div className="botones-voto">
                        <button onClick={() => puntosSnoopy > 0 && setPuntosSnoopy(puntosSnoopy - 1)} className="btn-menos">-1</button>
                        <button onClick={() => puntosSnoopy < 10 && setPuntosSnoopy(puntosSnoopy + 1)} className="btn-mas">+1</button>
                    </div>
                </div>

                {/* 5. El Grinch */}
                <div className="tarjeta-voto">
                    <img src={Grinch} alt="El Grinch" />
                    <h3>El Grinch</h3>
                    <div className="puntuacion">⭐ {puntosGrinch} / 10</div>
                    <div className="botones-voto">
                        <button onClick={() => puntosGrinch > 0 && setPuntosGrinch(puntosGrinch - 1)} className="btn-menos">-1</button>
                        <button onClick={() => puntosGrinch < 10 && setPuntosGrinch(puntosGrinch + 1)} className="btn-mas">+1</button>
                    </div>
                </div>
            </div>

            <div className="resumen-total">
                <h3>Puntaje navideño acumulado: <span>{totalPuntos} / 50 pts</span></h3>
            </div>
        </div>
    );
}

export default Estados;
