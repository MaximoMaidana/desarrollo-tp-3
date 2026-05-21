import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"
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
            <h1>Movimientos de {name}</h1>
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

        </div>
    )
}

export default Movimientos