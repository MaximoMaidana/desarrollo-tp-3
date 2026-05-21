import FilaMoviento from "./FilaMovimiento"

function TablaMovimientos ({movimientos, version, metodo}){
    
    return(
        <div className="tabla-movimientos-container">
            <div className="header-tabla">
                <span>Nombre</span>
                <span>Base</span>
                <span>Tipo</span>
                <span>Nivel</span>
                <span>Poder</span>
                <span>PP</span>
                <span>Precisión</span>
                <span>Descripción</span>
            </div>
            <ul className="tabla-cuerpo">
                {movimientos.map((m)=>(
                    <FilaMoviento 
                        key={m.move.name} 
                        movimiento={m}
                        version={version} 
                        metodo={metodo}   
                    />
                ))}        
            </ul>
        </div>
    )
}

export default TablaMovimientos