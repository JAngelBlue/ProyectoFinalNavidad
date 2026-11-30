import whatsappImg from './assets/whatsapp.jpg'
import tiktokImg from './assets/tiktok.jpg'
import instagramImg from './assets/instagram.jpg'
import facebookImg from './assets/facebook.jpg'
import './Redes.css'

function Redes(){
    return(
        <div className='redes'>
            <div className="img1">
                <a href="https://wa.me/59169835475"><img className="imagen" src={whatsappImg} alt="" /></a>
            </div>
            <div className="img2">
                <a href="https://www.facebook.com/jhonangel.quispequispe.58?locale=es_LA"><img className="imagen" src={facebookImg} alt="" /></a>
            </div>
            <div className="img3">
                <a href="https://www.tiktok.com/@jangelblue"><img className="imagen" src={tiktokImg} alt="" /></a>
            </div>
            <div className="img4">
                <a href="https://www.instagram.com/jangel_blue/"><img className="imagen" src={instagramImg} alt="" /></a>
            </div>
            <div className='descrip'><h2>Redes de Jhon Quispe</h2></div>
            
        </div>
    );
}
export default Redes;