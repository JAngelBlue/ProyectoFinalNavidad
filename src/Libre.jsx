import './Libre.css';

function Libre() {
    // Función simple para evitar que la página se recargue al enviar la carta
    const enviarCarta = (e) => {
        e.preventDefault();
        alert("🎅 ¡Jo, jo, jo! Tu carta ha sido enviada directo al Polo Norte.");
    };

    return (
        <div className="fondo-libre">
            <h1>🎅 Escribe a Santa lo que quieres esta Navidad 🎄</h1>
            <p>Cuéntale cómo te portaste este año y qué deseas encontrar bajo el árbol</p>

            <div className="contenedor-carta">
                {/* Columna izquierda: El formulario tipo carta */}
                <form className="hoja-carta" onSubmit={enviarCarta}>
                    <h2>Querido Santa Claus...</h2>

                    <div className="campo-carta">
                        <label>Tu nombre:</label>
                        <input type="text" placeholder="Ej. Jhon" required />
                    </div>

                    <div className="campo-carta">
                        <label>¿Cómo te portaste este año?</label>
                        <select>
                            <option>😇 Muy bien (me merezco todo)</option>
                            <option>🙂 Bien (con algunos pequeños errores)</option>
                            <option>😅 Más o menos (prometo mejorar)</option>
                        </select>
                    </div>

                    <div className="campo-carta">
                        <label>Escribe tus deseos o regalos:</label>
                        <textarea 
                            rows="5" 
                            placeholder="Querido Santa, para esta Navidad me gustaría pedir..." 
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn-enviar-santa">
                        ✉️ Enviar carta al Polo Norte
                    </button>
                </form>

                {/* Columna derecha: Detalles navideños decorativos */}
                <div className="panel-polo-norte">
                    <div className="tarjeta-info">
                        <h3>📮 Correo Oficial</h3>
                        <p>Destino: Taller de Santa, Polo Norte.</p>
                        <p>Estado: <strong>Recibiendo cartas</strong></p>
                    </div>

                    <div className="tarjeta-info">
                        <h3>🍪 No olvides dejar</h3>
                        <p>• Un vaso de leche tibia</p>
                        <p>• Galletas navideñas o panetón</p>
                        <p>• Zanahorias para los renos</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Libre;
