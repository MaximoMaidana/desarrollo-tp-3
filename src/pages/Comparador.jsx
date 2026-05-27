import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { URL_BASE_API } from "../utils/constantes";
import { traducir } from "../utils/traducir";
import ComparadorCard from "../components/ComparadorCard";

function Comparador() {
    const [searchParams] = useSearchParams();
    const poke1Param = searchParams.get("poke1");

    const [pokemonA, setPokemonA] = useState(null);
    const [pokemonB, setPokemonB] = useState(null);

    const [errorA, setErrorA] = useState(null);
    const [errorB, setErrorB] = useState(null);
    
    const [loadingA, setLoadingA] = useState(false)
    const [loadingB, setLoadingB] = useState(false)


    useEffect(() => {
        if (poke1Param) {
            setLoadingA(true)
            setErrorA(null);
            axios.get(`${URL_BASE_API}/${poke1Param.toLowerCase()}`)
                .then((res) => {
                    setLoadingA(false)
                    setPokemonA(res.data);
                })
                .catch(() => {
                    setLoadingA(false)
                    setErrorA("No se pudo cargar el Pokémon inicial.")
                })
        }
    }, [poke1Param]);

    const ejecutarBusqueda = (nombre, slot) => {
        if(slot === 'A'){
            setLoadingA(true)
        }else{
            setLoadingB(true)
        }
        axios.get(`${URL_BASE_API}/${nombre.toLowerCase().trim()}`)
            .then((res) => {
                if (slot === "A") {
                    setLoadingA(false);
                    setPokemonA(res.data);
                    setErrorA(null);
                } else {
                    setLoadingB(false);
                    setPokemonB(res.data);
                    setErrorB(null);
                }
            })
            .catch(() => {
                setLoadingA(false)
                if (slot === "A") {
                    setLoadingA(false)
                    setPokemonA(null);
                    setErrorA("Pokémon no encontrado.");
                } else {
                    setLoadingB(false)
                    setPokemonB(null);
                    setErrorB("Pokémon no encontrado.");
                }
            });
    };

    const calcularBST = (pokemon) => {
        if (!pokemon) return 0;
        return pokemon.stats.reduce((acc, curr) => acc + curr.base_stat, 0);
    };

    const bstA = calcularBST(pokemonA);
    const bstB = calcularBST(pokemonB);

    return (
        <div className="pagina-comparador">
            <header className="encabezado-comparador">
                <Link to="/" className="btn-volver">⬅ Volver al Catálogo</Link>
                <h2>Comparación</h2>
            </header>

            <div className="rejilla-comparativa">
                <ComparadorCard 
                    pokemon={pokemonA} 
                    error={errorA}
                    loading={loadingA} 
                    slotLabel="A" 
                    onBuscar={(nombre) => ejecutarBusqueda(nombre, "A")} 
                    onLimpiar={() => { setPokemonA(null); setErrorA(null); }}
                />

                <div className="columna-matriz-metricas">
                    {pokemonA || pokemonB ? (
                        <table className="tabla-matriz-comparativa">
                            <thead>
                                <tr>
                                    <th>Puntos A</th>
                                    <th>Estadística</th>
                                    <th>Puntos B</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 6 }).map((_, indice) => {
                                    const statA = pokemonA?.stats[indice]; 
                                    const statB = pokemonB?.stats[indice];

                                    const valorA = statA ? statA.base_stat : 0; 
                                    const valorB = statB ? statB.base_stat : 0;
                                    const nombreStat = statA?.stat.name || statB?.stat.name || ""; 

                                    const ganaA = pokemonA && pokemonB && valorA > valorB;
                                    const ganaB = pokemonA && pokemonB && valorB > valorA;

                                    return (
                                        <tr key={nombreStat || indice}>
                                            <td className={ganaA ? "celda-ganador" : ""}>{pokemonA ? valorA : "-"}</td>
                                            <td className="celda-nombre-stat">{traducir(nombreStat).toUpperCase()}</td>
                                            <td className={ganaB ? "celda-ganador" : ""}>{pokemonB ? valorB : "-"}</td>
                                        </tr>
                                    );
                                })}

                                <tr className="fila-total-bst">
                                    <td className={pokemonA && pokemonB && bstA > bstB ? "celda-ganador" : ""}>
                                        {pokemonA ? bstA : "-"}
                                    </td>
                                    <td className="celda-nombre-stat">TOTAL BASE (BST)</td>
                                    <td className={pokemonA && pokemonB && bstB > bstA ? "celda-ganador" : ""}>
                                        {pokemonB ? bstB : "-"}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    ) : (
                        <p className="indicacion-vacia">Busca uno o dos Pokémon para ver la matriz comparativa de combate.</p>
                    )}
                </div>

                <ComparadorCard 
                    pokemon={pokemonB} 
                    error={errorB}
                    loading={loadingB} 
                    slotLabel="B" 
                    onBuscar={(nombre) => ejecutarBusqueda(nombre, "B")}
                    onLimpiar={() => { setPokemonB(null); setErrorB(null); }}
                />
            </div>
        </div>
    );
}

export default Comparador;