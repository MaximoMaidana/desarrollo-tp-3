import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import traducciones from '../utils/traducciones'

function PokemonCard ({pokemon}){
    const [datosPokemon, setDatosPokemon] = useState(pokemon.types ? pokemon : null)
    
    useEffect(()=>{
        if(!datosPokemon && pokemon.url)
        axios.get(`${pokemon.url}`)
        .then((response)=>{
            setDatosPokemon(response.data)
        })
    },[datosPokemon, pokemon.url])

    if (!datosPokemon) {
        return <div className="card">Cargando...</div>;
    }
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${datosPokemon.id}.png`;
    
    let idReal = datosPokemon.id;

    if (idReal >= 10000 && datosPokemon.species?.url) {
        idReal = datosPokemon.species.url.split("/").filter(Boolean).pop();
    }
    const numPokedex = idReal.toString().padStart(4, "0");

    return (
        <Link to={`/pokemon/${datosPokemon.name}`} className="card-link">
            <div className="card">
                <img className="card-imagen" src={imgUrl} alt={pokemon.name} />
                <h3 className="card-nombre">{pokemon.name.toUpperCase().replaceAll("-", " ")}</h3>
                <p className="card-id">#{numPokedex}</p>
                
                <div className="card-tipos">
                    {datosPokemon.types.map((item) =>{
                        const tipoIngles = item.type.name
                        const tipoEspanol = traducciones[tipoIngles] || tipoIngles
                        return (
                        <span key={tipoIngles} className={`type-badge ${tipoIngles}`}>
                            {tipoEspanol}
                        </span>
                        )
                    })}
                </div>

                <div className="card-footer">
                    <Link to={`/pokemon/${datosPokemon.name}/movimientos`} className="moves-link">
                        movimientos
                    </Link>
                </div>
            </div>
        </Link>
    )
}

export default PokemonCard