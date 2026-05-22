import { useState, useEffect } from "react"
import axios from "axios"
import { useParams, useNavigate } from "react-router-dom"
import TablaMovimientos from "../components/TablaMovimientos"
import FiltroMovimientos from "../components/FiltroMovimientos"
import "../styles/Movimientos.css"

function Movimientos (){
    const [pokemon, setPokemon] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [version, setVersion] = useState('scarlet-violet')
    const [metodo, setMetodo] = useState('level-up')
    const [movimientos, setMovimiento] = useState([])
    const { name } = useParams(); 
    const navigate = useNavigate(); // Para que funcione el botón Volver si lo usás

    // Función auxiliar para traducir los tipos en el header
    const traducir = (tipo) => {
        const tiposEsp = {
            normal: "Normal", fighting: "Lucha", flying: "Volador", poison: "Veneno",
            ground: "Tierra", rock: "Roca", bug: "Bicho", ghost: "Fantasma",
            steel: "Acero", fire: "Fuego", water: "Agua", grass: "Planta",
            electric: "Eléctrico", psychic: "Psíquico", ice: "Hielo",
            dragon: "Dragón", dark: "Siniestro", fairy: "Hada"
        };
        return tiposEsp[tipo] || tipo;
    };

    function obtenerPokemon(){
        setLoading(true)
        setError(false)
        axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then((response) => {
            setLoading(false)
            setPokemon(response.data)
        })
        .catch((err)=>{
            setLoading(false)
            setError("No se pudo cargar el Pokemon")
        })
    }

    function obtenerMovimientosFiltrados(){
        if (!pokemon) return;

        setMovimiento (()=>{
            const filtrados = pokemon.moves.filter (m =>{
                return m.version_group_details.some(detalle => 
                    detalle.version_group.name === version &&
                    detalle.move_learn_method.name === metodo
                )   
            })
            const resultado = filtrados.map(m => {
            return {
                move: m.move,
                detalle: m.version_group_details.find(d => 
                    d.version_group.name === version &&
                    d.move_learn_method.name === metodo
                    )
                }
            })
            if (metodo === "level-up") {
                resultado.sort((a, b) => a.detalle.level_learned_at - b.detalle.level_learned_at)
            } else {
                resultado.sort((a, b) => a.move.name.localeCompare(b.move.name))
            }
            return resultado
        })
    }

    useEffect(()=>{
        obtenerPokemon()
    }, [name])

    useEffect(()=>{
        obtenerMovimientosFiltrados()
    }, [pokemon, version, metodo])

    return(
        <div className="moves-container">
            {loading && <div className="loading-global">Cargando datos del Pokémon...</div>}
            {error && <div className="error-global">{error}</div>}

            {pokemon && !loading && (
                <>
                    <div className="moves-header">
                        <div className="header-info-pokemon">
                            <img 
                                src={pokemon.sprites?.front_default} 
                                alt={pokemon.name} 
                                className="header-sprite" 
                            />
                            
                            <div className="header-textos">
                                <span className="header-id"># {pokemon.id?.toString().padStart(4, '0')}</span>
                                <h1 className="moves-title">{pokemon.name}</h1>
                            </div>

                            <div className="header-tipos">
                                {pokemon.types?.map(t => (
                                    <span key={t.type.name} className={`tipo-badge ${t.type.name}`}>
                                        {traducir(t.type.name)}
                                    </span>
                                ))}
                            </div>
                        </div>
                                
                        <button className="btn-back" onClick={() => navigate(-1)}>Volver</button>
                    </div>

                    <div className="filtros-container">
                        <FiltroMovimientos 
                            setVersion={setVersion} 
                            version={version}
                            setMetodo={setMetodo}
                            metodo={metodo}
                        />
                    </div>

                    <div className="main-content">
                        <TablaMovimientos 
                            movimientos={movimientos} 
                            version={version}
                            metodo={metodo}
                        />
                    </div>
                </>
            )}
        </div>
    )
}

export default Movimientos; 