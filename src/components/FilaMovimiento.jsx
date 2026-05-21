import { useState, useEffect } from "react"
import axios from "axios"
import { traducir } from "../utils/traducir"


function FilaMoviento({movimiento, version, metodo}){
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [infoExtra, setInfoExtra] = useState(null)
    

    function obtenerInfoExtra() {
        setLoading(true)
        setError(false)
        axios.get(`${movimiento.move.url}`)
        .then((response)=>{
            setLoading(false)
            setInfoExtra(response.data)
        })
        .catch(err=>{
            setLoading(false)
            setError("No se pudieron cargar los infoExtra del Movimiento")
        })
    }

    useEffect(()=>{
        obtenerInfoExtra()
    },[movimiento.move.url])

    const descripcionEsp = infoExtra?.flavor_text_entries.find(e => e.language.name === 'es')?.flavor_text
    const nameEsp = infoExtra?.names.find(e => e.language.name === 'es')?.name
    return (
        <div>
            
            {loading && <span> Cargando datos...</span>}

            <span className="nombre">{nameEsp} |</span>
            
            {metodo === "level-up" && (
                <span className="nivel"> Nivel: {movimiento.detalle?.level_learned_at} |</span>
            )}

            {infoExtra && !loading && (
                <span className="detalles-extra">
                    <span> Base: {traducir(infoExtra.damage_class.name)}</span> |
                    <span> Tipo: {traducir(infoExtra.type.name)}</span> |
                    <span> Pwr: {infoExtra.power || 0}</span> |  
                    <span> PP: {infoExtra.pp}</span> |
                    <span> Acc: {infoExtra.accuracy ? `${infoExtra.accuracy}%` : "--"}</span> |
                    <span> {descripcionEsp || "Sin descripción disponible."}</span>
                </span>
            )}
        </div>
    )   
}

export default FilaMoviento