import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "./PokemonCard"; 


function NodoEvolucion({ nodo }) {
    if (!nodo) return null;

    
    const datosPokemon = {
        name: nodo.species.name,
        url: `https://pokeapi.co/api/v2/pokemon/${nodo.species.name}`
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
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}


function CadenaEvolutiva({ urlEspecie }) {
    const [arbolEvolutivo, setArbolEvolutivo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!urlEspecie) return;

        setLoading(true);

        axios.get(urlEspecie)
            .then((resEspecie) => {
                const urlCadena = resEspecie.data.evolution_chain.url;
                
  
                return axios.get(urlCadena);
            })
            .then((resCadena) => {

                setArbolEvolutivo(resCadena.data.chain);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error al cargar la estructura evolutiva:", error);
                setLoading(false);
            });
    }, [urlEspecie]);

    if (loading) {
        return <p className="cargando-texto">Cargando árbol evolutivo...</p>;
    }

    return (
        <div className="seccion-evoluciones">
            <h3>Cadena Evolutiva</h3>
            
            {arbolEvolutivo && arbolEvolutivo.evolves_to.length === 0 ? (
                <p className="no-evoluciones">Este Pokémon no posee evoluciones conocidas.</p>
            ) : (
                <div className="vista-arbol-evolutivo">
                    <NodoEvolucion nodo={arbolEvolutivo} />
                </div>
            )}
        </div>
    );
}

export default CadenaEvolutiva;