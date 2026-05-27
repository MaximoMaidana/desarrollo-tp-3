import { useState } from "react";
import { traducir } from "../utils/traducir";
import { obtenerPerfilDefensivo } from "../utils/tablaTipos";
import SearchBar from "./SearchBar";
function ComparadorCard({ pokemon, error, onBuscar, slotLabel, onLimpiar }) {
  

    const manejarEnvio = (e) => {
        e.preventDefault();
        if (busqueda.trim()) onBuscar(busqueda);
    };

    // extrae arrays de defensas
    const { debilidades, resistencias, inmunidades } = pokemon 
        ? obtenerPerfilDefensivo(pokemon.types) 
        : { debilidades: [], resistencias: [], inmunidades: [] };


    
    return (
        <div className="columna-pokemon">
            <SearchBar 
                obtenerPokemon={onBuscar} 
                obtenerLista={onLimpiar} 
            />
            
            {error && <p className="error-texto">{error}</p>}

            {pokemon ? (
                <div className="tarjeta-datos-comparacion">
                    <img src={pokemon.sprites.front_default} alt={pokemon.name} />
                    <h3>{pokemon.name.toUpperCase()}</h3>
                    


                    <div className="card-tipos">
                        {pokemon.types.map((item) =>{
                            return (
                            <span key={item.type.name} className={`tipo-badge ${item.type.name}`}>
                                {traducir(item.type.name)}
                            </span>
                            )
                        })}
                    </div>

                    {/* Efectividad defensiva */}
                    <div className="bloque-afinidad-elemental">
                        
                        {/* Debilidades */}
                        <div className="grupo-afinidad">
                            <h5>Debilidades (Daño Recibido):</h5>
                            <div className="contenedor-badges">
                                {debilidades.length === 0 ? <p className="texto-vacio">-</p> : 
                                    debilidades.map(d => (
                                        <span key={d.tipo} className={`badge-tipo debilidad x${d.valor}`}>
                                            {traducir(d.tipo)} <sub>x{d.valor}</sub>
                                        </span>
                                    ))
                                }
                            </div>
                        </div>

                        {/* Resistencias */}
                        <div className="grupo-afinidad">
                            <h5>Resistencias (Daño Reducido):</h5>
                            <div className="contenedor-badges">
                                {resistencias.length === 0 ? <p className="texto-vacio">-</p> : 
                                    resistencias.map(r => (
                                        <span key={r.tipo} className={`badge-tipo resistencia x${r.valor.toString().replace(".", "")}`}>
                                            {traducir(r.tipo)} <sub>x{r.valor}</sub>
                                        </span>
                                    ))
                                }
                            </div>
                        </div>

                        {/* Inmunidades */}
                        <div className="grupo-afinidad">
                            <h5>Inmunidades (Sin Daño):</h5>
                            <div className="contenedor-badges">
                                {inmunidades.length === 0 ? <p className="texto-vacio">-</p> : 
                                    inmunidades.map(i => (
                                        <span key={i.tipo} className="badge-tipo inmunidad">
                                            {traducir(i.tipo)} <sub>x0</sub>
                                        </span>
                                    ))
                                }
                            </div>
                        </div>

                    </div>

                </div>
            ) : (
                <div className="ranura-vacia">Slot Disponible {slotLabel}</div>
            )}
        </div>
    );
}

export default ComparadorCard;