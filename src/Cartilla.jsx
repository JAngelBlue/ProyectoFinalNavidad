import './Cartilla.css'
function Cartilla(props){
    return(
        <div className="cartilla">
            <h1> Titulo:{props.titulo}</h1>
            <img src={props.imagen} alt="notFout" />
            <p>Descripcion: {props.descripcion}</p>
        </div>
    );
}
export default Cartilla;