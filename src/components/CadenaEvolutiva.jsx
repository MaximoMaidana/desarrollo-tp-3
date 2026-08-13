import { useEffect, useState } from "react";
import axios from "axios";
import { URL_BASE_API } from "../utils/constantes";
import PokemonCard from "./PokemonCard";
import Loading from "./Loading";
//DICCIONARIO RESOLUTOR: Convierte los nombres base en los nombres exactos que exige la API
function resolverNombreAPI(nombreBase, region, nombreActual) {
    // Si el nombre actual de la página contiene la raíz, respetamos la variante del usuario
    if (nombreActual && nombreActual.includes(nombreBase)) return nombreActual;

    if (region === "galar") {
        const galarianos = {
            "meowth": "meowth-galar", "ponyta": "ponyta-galar", "rapidash": "rapidash-galar",
            "slowpoke": "slowpoke-galar", "slowbro": "slowbro-galar", "slowking": "slowking-galar",
            "farfetchd": "farfetchd-galar", "weezing": "weezing-galar", "mr-mime": "mr-mime-galar",
            "corsola": "corsola-galar", "zigzagoon": "zigzagoon-galar", "linoone": "linoone-galar",
            "darumaka": "darumaka-galar", "darmanitan": "darmanitan-galar-standard", 
            "yamask": "yamask-galar", "stunfisk": "stunfisk-galar"
        };
        if (galarianos[nombreBase]) return galarianos[nombreBase];
    }

    if (region === "hisui") {
        const hisuianos = {
            "growlithe": "growlithe-hisui", "arcanine": "arcanine-hisui", "voltorb": "voltorb-hisui",
            "electrode": "electrode-hisui", "typhlosion": "typhlosion-hisui", "qwilfish": "qwilfish-hisui",
            "sneasel": "sneasel-hisui", "samurott": "samurott-hisui", "lilligant": "lilligant-hisui",
            "basculin": "basculin-white-striped", "zoroark": "zoroark-hisui", "zorua": "zorua-hisui",
            "braviary": "braviary-hisui", "sliggoo": "sliggoo-hisui", "goodra": "goodra-hisui",
            "avalugg": "avalugg-hisui", "decidueye": "decidueye-hisui"
        };
        if (hisuianos[nombreBase]) return hisuianos[nombreBase];
    }

    if (region === "alola") {
        const alolanos = {
            "rattata": "rattata-alola", "raticate": "raticate-alola", "raichu": "raichu-alola",
            "sandshrew": "sandshrew-alola", "sandslash": "sandslash-alola", "vulpix": "vulpix-alola",
            "ninetales": "ninetales-alola", "diglett": "diglett-alola", "dugtrio": "dugtrio-alola",
            "meowth": "meowth-alola", "persian": "persian-alola", "geodude": "geodude-alola",
            "graveler": "graveler-alola", "golem": "golem-alola", "grimer": "grimer-alola",
            "muk": "muk-alola", "exeggutor": "exeggutor-alola", "marowak": "marowak-alola"
        };
        if (alolanos[nombreBase]) return alolanos[nombreBase];
    }

    // Solución al crasheo 404 de la línea evolutiva normal
    if (!region && nombreBase === "darmanitan") return "darmanitan-standard";

    return nombreBase;
}

function NodoEvolucion({ nodo, nombrePokemonActual, regionActiva }) {
    if (!nodo) return null;

    const nombreBaseApi = nodo.species.name; 
    
    // Inyectamos el nombre perfecto para que PokemonCard nunca tire error 404
    const nombreFinal = resolverNombreAPI(nombreBaseApi, regionActiva, nombrePokemonActual);

    const datosPokemon = {
        name: nombreFinal,
        url: `${URL_BASE_API}/${nombreFinal}`
    };

    // FILTRADO INTELIGENTE (Solo bloqueamos ramas bifurcadas, no cortamos la cadena)
    const ramasFiltradas = (nodo.evolves_to || []).filter((subNodo) => {
        const siguiente = subNodo.species.name;

        if (regionActiva === "galar") {
            if (siguiente === "persian") return false; // Bloquea a Persian, permite Perrserker
        } else if (regionActiva === "hisui") {
            if (siguiente === "scizor") return false; // Bloquea Scizor, permite Kleavor
            if (siguiente === "weavile") return false; // Bloquea Weavile, permite Sneasler
        } else {
            // Línea Estándar: Oculta las mutaciones regionales si el usuario ve el Pokémon normal
            const mutaciones = ["perrserker", "sirfetchd", "mr-rime", "cursola", "runerigus", "obstagoon", "kleavor", "sneasler", "overqwil", "ursaluna", "basculegion-male", "basculegion-female"];
            if (mutaciones.includes(siguiente)) return false;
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
                                regionActiva={regionActiva} // Pasamos la región hacia los hijos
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

    // DETERMINAR LA REGIÓN UNA SOLA VEZ AL INICIO PARA TODA LA CADENA
    let regionActiva = null;
    if (nombrePokemonActual) {
        const regiones = ["alola", "galar", "hisui", "paldea"];
        regiones.forEach(reg => {
            if (nombrePokemonActual.includes(reg)) regionActiva = reg;
        });
        
        // Excepciones de nombres únicos
        const exclusivasGalar = ["cursola", "perrserker", "mr-rime", "runerigus", "obstagoon", "sirfetchd"];
        if (exclusivasGalar.includes(nombrePokemonActual)) regionActiva = "galar";
        
        const exclusivasHisui = ["kleavor", "sneasler", "overqwil", "wyrdeer", "ursaluna"];
        if (exclusivasHisui.includes(nombrePokemonActual)) regionActiva = "hisui";
    }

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
    }, [urlEspecie, nombrePokemonActual]);

    if (loading) {
        return <Loading/>;
    }

    if(error){
        return <Error mensaje={error}/>
    }

    return (
        <div className="seccion-evoluciones">
            <h3>Cadena Evolutiva</h3>
            {arbolEvolutivo && (
                <div className="vista-arbol-evolutivo">
                    <NodoEvolucion 
                        nodo={arbolEvolutivo} 
                        nombrePokemonActual={nombrePokemonActual} 
                        regionActiva={regionActiva}
                    />
                </div>
            )}
        </div>
    );
}

export default CadenaEvolutiva;