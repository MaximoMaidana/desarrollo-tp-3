import { traducir } from "../utils/traducir";

function ItemHabilidad({ nombreEsp, esOculta, descripcionEsp }) {
    return (
        <li className={`item-habilidad ${esOculta ? "habilidad-oculta" : ""}`}>
            <div>
                <strong>{nombreEsp.toUpperCase()}</strong>
                {esOculta && <span className="etiqueta-oculta"> (Habilidad Oculta)</span>}
            </div>
            <p className="descripcion-habilidad">{descripcionEsp}</p>
        </li>
    );
}

export default ItemHabilidad;

