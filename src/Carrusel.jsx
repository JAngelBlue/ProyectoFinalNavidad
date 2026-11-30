import './Carrusel.css'
import Imagen1 from './assets/imagen1.jpg';
import Imagen2 from './assets/imagen2.jpg';
import Imagen3 from './assets/imagen3.jpg';
function Carrusel(){
    return(
        <div className="fondo">
            <h2>Este soy yo esperando la navidad con muchas ansias, espero que tu tambien</h2>
            <div id="carouselExampleFade" className="carousel carousel-fade">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                    <img src={Imagen1} className="d-block w-100 rounded-5" alt="..."/>
                    </div>
                    <div className="carousel-item">
                    <img src={Imagen2} className="d-block w-100 rounded-5" alt="..."/>
                    </div>
                    <div className="carousel-item">
                    <img src={Imagen3} className="d-block w-100 rounded-5" alt="..."/>
                    </div>
                </div>
                <div>
                    <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-icon-prev" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-icon-next" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
            <p>Imagina un dia de lluvia, pero de noche, con una chocolatada y un paneton. Ya sea que lo disfrutes solo o acompañado, me encantaria que sintieras el sentimiento tan agradable y acogedor de la navidad que vuelve todos los años!!...</p>
        </div>
    );

}
export default Carrusel;