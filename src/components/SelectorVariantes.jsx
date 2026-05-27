import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SelectorVariantes({ urlEspecie, nombrePokemonActual }) {
    const [variedades, setVariedades] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!urlEspecie) return;

        axios.get(urlEspecie)
            .then((res) => {
                const todasLasVariedades = res.data.varieties || [];
                
                const baseName = nombrePokemonActual.split("-")[0];

                
                //filtro: solo mantiene variantes que pertenezcan a esta etapa evolutiva específica
                const variedadesFiltradas = todasLasVariedades.filter((v) => 
                    v.pokemon.name.startsWith(baseName)
                );

                setVariedades(variedadesFiltradas);
            })
            .catch((err) => {
                console.error("Error cargando formas alternativas:", err);
            });
    }, [urlEspecie, nombrePokemonActual]);

    // Si solo tiene una forma estandar, no muestra el selector
    if (variedades.length <= 1) return null;

    const manejarCambioForma = (e) => {
        const formaSeleccionada = e.target.value;
        //cambia la ruta para que pokemonDetalle recarge automáticamente
        navigate(`/pokemon/${formaSeleccionada}`);
    };

    return (
        <div className="contenedor-selector-variantes">
            <label htmlFor="dropdown-formas" className="etiqueta-variantes">
                Variaciones Disponibles: 
            </label>
            <select
                id="dropdown-formas"
                value={nombrePokemonActual}
                onChange={manejarCambioForma}
                className="select-formas-pokemon"
            >
                {variedades.map((v) => {
                    const nombreForma = v.pokemon.name;

                    
                    let textoOpcion = nombreForma.toUpperCase().replace("-", " (") + ")";
                    if (!nombreForma.includes("-")) {
                        textoOpcion = nombreForma.toUpperCase() + " (ESTÁNDAR)";
                    }

                    return (
                        <option key={nombreForma} value={nombreForma}>
                            {textoOpcion}
                        </option>
                    );
                })}
            </select>
        </div>
    );
}

export default SelectorVariantes;