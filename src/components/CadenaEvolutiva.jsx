import { useEffect, useState } from "react";
import axios from "axios";
import { URL_BASE_API } from "../utils/constantes";
import PokemonCard from "./PokemonCard";
import Loading from "./Loading";
function NodoEvolucion({ nodo, nombrePokemonActual }) {
    if (!nodo) return null;

    const nombreBaseApi = nodo.species.name; // Ej: "meowth", "persian", "perrserker"
    let nombreFinal = nombreBaseApi;

    //Detecta si el usuario está visualizando una variante regional
    let sufijoRegionalActivo = null;
    const sufijosRegionales = ["alola", "galar", "hisui", "paldea"];

    if (nombrePokemonActual && nombrePokemonActual.includes("-")) {
        const partes = nombrePokemonActual.split("-");
        const sufijoDetectado = partes.slice(1).join("-");
        if (sufijosRegionales.includes(sufijoDetectado)) {
            sufijoRegionalActivo = sufijoDetectado;
        }
    }

    // Dicionario de mapeo de exclusividades
    // Indica qué Pokémon pertenecen únicamente a qué líneas
    const exclusividadesRegionales = {
        // Evoluciones exclusivas de formas base / Kanto
        "persian": "estandar",
        // Evoluciones exclusivas de Galar
        "perrserker": "galar",
        "sirfetchd": "galar",
        "mr-rime": "galar",
        // Evoluciones exclusivas de Hisui
        "kleavor": "hisui",
        "basculegion-male": "hisui",
        "basculegion-female": "hisui",
        "sneasler": "hisui",
        "overqwil": "hisui",
        // Evoluciones exclusivas de Alola
        "marowak-alola": "alola"
    };


    if (sufijoRegionalActivo) {

        if (!exclusividadesRegionales[nombreBaseApi]) {
            nombreFinal = `${nombreBaseApi}-${sufijoRegionalActivo}`;
        }
    }

    const datosPokemon = {
        name: nombreFinal,
        url: `${URL_BASE_API}/${nombreFinal}`
    };

    //FILTRADO DE RAMAS: Decidir qué evoluciones mostrar en el mapa
    const ramasFiltradas = (nodo.evolves_to || []).filter((subNodo) => {
        const siguientePokemon = subNodo.species.name;
        const regionExclusiva = exclusividadesRegionales[siguientePokemon];

        if (sufijoRegionalActivo) {
            
            if (regionExclusiva === "estandar") return false;
            
            if (regionExclusiva && regionExclusiva !== sufijoRegionalActivo) return false;
        } else {
            if (regionExclusiva && regionExclusiva !== "estandar") return false;
        }
        return true;
    });

    const tieneEvoluciones = ramasFiltradas.length > 0;

    return (
        <div className="nodo-evolucion-contenedor">
            <div className="tarjeta-actual">
                <PokemonCard pokemon={datosPokemon} />
            </div>
            {tieneEvoluciones && (
                <div className="ramas-evolutivas">
                    <span className="flecha-evolucion">➔</span>
                    <div className="contenedor-hijos">
                        {ramasFiltradas.map((subNodo) => (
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
        return <p className="cargando-texto"><Loading /></p>;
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