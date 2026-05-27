import "../styles/Error.css";

function Error({ mensaje, elReintento }) {
    return (
        <div className="error-contenedor">
            <div className="error-tarjeta">
                <div className="error-icono">⚠️</div>
                <h3 className="error-titulo">¡Ups! Algo salió mal</h3>
                <p className="error-mensaje">{mensaje || "Hubo un problema al conectar con la Pokédex."}</p>
            </div>
        </div>
    );
}

export default Error;