import PokemonCard from "./PokemonCard"

function PokemonGrid({listaPokemon}){

    return(
        <div className="card-grid">
            {listaPokemon.length > 0 ? (
                listaPokemon.map((pokemon)=>
                    <PokemonCard key={pokemon.name} pokemon={pokemon}/>
                )
            ): (
                <p>No se encontraron movimientos</p>
            )}
        </div>
    )
}

export default PokemonGrid