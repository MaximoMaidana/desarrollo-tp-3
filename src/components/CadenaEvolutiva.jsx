import { useEffect, useState } from "react";
import axios from "axios";
import { URL_BASE_API } from "../utils/constantes";
import PokemonCard from "./PokemonCard";
import Loading from "./Loading";

function NodoEvolucion({ nodo, nombrePokemonActual }) {
    if (!nodo) return null;

    const nombreBaseApi = nodo.species.name; 
    let nombreFinal = nombreBaseApi;

    if (nombrePokemonActual && nombrePokemonActual.includes("-")) {
        const partes = nombrePokemonActual.split("-");
        const sufijo = partes.slice(1).join("-"); 

        // sufijos regionales para los que se debe transformar la cadena evolutiva entera (no incluye formas variantes como gmax o mega)
        const sufijosRegionales = ["alola", "galar", "hisui", "paldea"];

        if (sufijosRegionales.includes(sufijo)) {
            nombreFinal = `${nombreBaseApi}-${sufijo}`;
        }
        
        
    }

    const datosPokemon = {
        name: nombreFinal,
        url: `${URL_BASE_API}/${nombreFinal}`
    };

    const tieneEvoluciones = nodo.evolves_to && nodo.evolves_to.length > 0;

    return (
        <div className="nodo-evolucion-contenedor">
            <div className="tarjeta-actual">
                <PokemonCard pokemon={datosPokemon} />
            </div>
            {tieneEvoluciones && (
                <div className="ramas-evolutivas">
                    <span className="flecha-evolucion">➔</span>
                    <div className="contenedor-hijos">
                        {nodo.evolves_to.map((subNodo) => (
                            <NodoEvolucion 
                                key={subNodo.species.name} 
                                nodo={subNodo} 
                                nombrePokemonActual={nombrePokemonActual} 
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function CadenaEvolutiva({ urlEspecie, nombrePokemonActual }) {
    const [arbolEvolutivo, setArbolEvolutivo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!urlEspecie) return;
        setLoading(true);
        setError(null)
        axios.get(urlEspecie)
            .then((resEspecie) => {
                const urlCadena = resEspecie.data.evolution_chain.url;
                return axios.get(urlCadena);
            })
            .then((resCadena) => {
                setLoading(false);
                setArbolEvolutivo(resCadena.data.chain);
            })
            .catch((err) => {
                setLoading(false);
                setError("Error al cargar la estructura evolutiva");
            });
    }, [urlEspecie]);

    if (loading) {
        return <Loading/>;
    }

    if(error){
        return <Error mensaje={error}/>
    }

    return (
        <div className="seccion-evoluciones">
            <h3>Cadena Evolutiva</h3>
            
            {arbolEvolutivo && arbolEvolutivo.evolves_to.length === 0 ? (
                <p className="no-evoluciones">Este Pokémon no posee evoluciones conocidas.</p>
            ) : (
                <div className="vista-arbol-evolutivo">
                    <NodoEvolucion nodo={arbolEvolutivo} nombrePokemonActual={nombrePokemonActual} />
                </div>
            )}
        </div>
    );
}

export default CadenaEvolutiva;