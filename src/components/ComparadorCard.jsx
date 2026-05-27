import { useState } from "react";
import { traducir } from "../utils/traducir";

function ComparadorCard({ pokemon, error, onBuscar, slotLabel }) {
    const [busqueda, setBusqueda] = useState("");

    const manejarEnvio = (e) => {
        e.preventDefault();
        if (busqueda.trim()) {
            onBuscar(busqueda);
        }
    };

    return (
        <div className="columna-pokemon">
            {/* Search Input for this specific slot */}
            <form onSubmit={manejarEnvio} className="caja-busqueda-slot">
                <input 
                    type="text" 
                    placeholder={`Buscar Pokémon ${slotLabel}...`} 
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <button type="submit">Buscar</button>
            </form>
            
            {error && <p className="error-texto">{error}</p>}

            {/* If data exists, display it; otherwise show an empty slot card */}
            {pokemon ? (
                <div className="tarjeta-datos-comparacion">
                    <img src={pokemon.sprites.front_default} alt={pokemon.name} />
                    <h3>{pokemon.name.toUpperCase()}</h3>
                    <div className="tipos-grupo">
                        {pokemon.types.map(t => (
                            <span key={t.type.name} className="pildora-tipo">
                                {traducir(t.type.name)}
                            </span>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="ranura-vacia">Slot Disponible {slotLabel}</div>
            )}
        </div>
    );
}

export default ComparadorCard;