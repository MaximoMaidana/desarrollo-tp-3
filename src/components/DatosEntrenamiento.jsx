import { useState, useEffect } from "react";
import ItemHabilidad from "./ItemHabilidad";
import axios from "axios";
import { Link } from "react-router-dom";
import Loading from "./Loading";
import Error from "./Error";

function DatosEntrenamiento({ experienciaBase, habilidades, nombrePokemon }) {
    const [habilidadesTraducidas, setHabilidadesTraducidas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!habilidades || habilidades.length === 0) return;

        setLoading(true);
        setError(null)
        const promesas = habilidades.map((item) => axios.get(item.ability.url));

        // Ejecuta en paralelo
        Promise.all(promesas)
            .then((respuestas) => {
                const datosFormateados = respuestas.map((respuesta, indice) => {
                    setLoading(false)
                    const datosAPI = respuesta.data;
                    const nombresPorIdioma = datosAPI.names;
                    
                    const registroEspanol = nombresPorIdioma.find(
                        (n) => n.language.name === "es"
                    );

                    const nombreFinal = registroEspanol 
                        ? registroEspanol.name 
                        : habilidades[indice].ability.name;

                    const registroDescripcion = datosAPI.flavor_text_entries.find(
                        (f) => f.language.name === "es"
                    );
                    
                    const efectoAlternativo = datosAPI.effect_entries.find(
                        (e) => e.language.name === "es"
                    );

                    let descripcionFinal = "No hay descripción disponible en español.";
                    if (registroDescripcion) {
                        descripcionFinal = registroDescripcion.flavor_text;
                    } else if (efectoAlternativo) {
                        descripcionFinal = efectoAlternativo.effect;
                    }

                    return {
                        id: datosAPI.id,
                        nombre: nombreFinal,
                        esOculta: habilidades[indice].is_hidden,
                        descripcionEsp: descripcionFinal, 
                    };

                });

                setHabilidadesTraducidas(datosFormateados);
            })
            .catch((err) => {
                setloading(false);
                setError("Error al traducir las habilidades")
            });
    }, [habilidades]);
    
    return (
        <div className="card-perfil-entrenamiento">
            <h3>Perfil de Entrenamiento</h3>
            
            <div className="grupo-perfil-info">
                <p>
                    <strong>Experiencia Base:</strong> 
                    <span className="badge-exp"> {experienciaBase} EXP</span>
                </p>
            </div>

            <div className="grupo-info-perfil">
                <h4>Habilidades</h4>
                {loading ? (
                    <Loading/>
                ) : error ? (
                    <Error mensaje={error}/>
                ) : (
                    <ul className="lista-habilidades">
                        {habilidadesTraducidas.map((hab) => (
                            <ItemHabilidad
                                key={hab.id}
                                nombreEsp={hab.nombre}
                                esOculta={hab.esOculta}
                                descripcionEsp={hab.descripcionEsp}
                            />
                        ))}
                    </ul>
                )}
            </div>
            {nombrePokemon && (
                <div className="footer-perfil-entrenamiento">
                    <hr className="separador-perfil" />
                    <Link 
                        to={`/pokemon/${nombrePokemon.toLowerCase()}/movimientos`} 
                        className="btn-ver-movimientos"
                    >
                        Movimientos
                    </Link>
                    <Link 
                        to={`/comparador?poke1=${nombrePokemon.toLowerCase()}`} 
                        className="btn-comparar-contextual"
                    >
                        Comparar este Pokemon
                    </Link>

                
                </div>
            )}
        </div>
    );
}

export default DatosEntrenamiento;