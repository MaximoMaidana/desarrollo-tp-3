import { useState, useEffect } from "react"
import axios from "axios"
import { traducir } from "../utils/traducir"
import Loading from "./Loading"
import Error from "./Error"


function FilaMovimiento({movimiento, version, metodo}){
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [infoExtra, setInfoExtra] = useState(null)
    

    function obtenerInfoExtra() {
        setLoading(true)
        setError(null)
        axios.get(`${movimiento.move.url}`)
        .then((response)=>{
            setLoading(false)
            setInfoExtra(response.data)
        })
        .catch((err)=>{
            setLoading(false)
            setError("No se pudo cargar la información del Movimiento")
        })
    }

    useEffect(()=>{
        obtenerInfoExtra()
    },[movimiento.move.url])

    const descripcionEsp = infoExtra?.flavor_text_entries.find(e => e.language.name === 'es')?.flavor_text
    const nameEsp = infoExtra?.names.find(e => e.language.name === 'es')?.name
    const nameFinal = nameEsp || movimiento.move.name.replace("-", " ")
    return (
        <li className="fila-movimiento">
            {loading ? (
                <div className="fila-loading"><Loading/></div>
            ) : error ? (
                <div className="fila-error-contenedor error-fila-mini">
                    <span className="celda-nombre-error">{nameFinal.toUpperCase()}</span>
                    <Error mensaje={error}/>
                </div>
            ) : (
                <>
                    <span className="celda-nombre">{nameFinal}</span>
                    <span>{infoExtra ? traducir(infoExtra.damage_class.name) : "--"}</span>
                    <span className="celda-tipo">
                        {infoExtra ? (
                            <span className={`tipo-badge ${infoExtra.type.name}`}>
                                {traducir(infoExtra.type.name)}
                            </span>
                        ) : "--"}
                    </span>
                    <span>
                        {metodo === "level-up" ? (movimiento.detalle?.level_learned_at || 0) : "--"}
                    </span>
                    <span>{infoExtra ? (infoExtra.power || "--") : "--"}</span>
                    <span>{infoExtra ? infoExtra.pp : "--"}</span>
                    <span>
                        {infoExtra ? (infoExtra.accuracy ? `${infoExtra.accuracy}%` : "--") : "--"}
                    </span>
                    <span className="celda-descripcion" title={descripcionEsp}>
                        {descripcionEsp || "Sin descripción disponible."}
                    </span>
                </>
            )}
        </li>
    )   
}

export default FilaMovimiento