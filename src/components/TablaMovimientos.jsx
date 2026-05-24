import FilaMovimiento from "./FilaMovimiento"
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
                {movimientos.length === 0 ? (
                    <li className="tabla-vacia">
                        No se encontraron movimientos para esta combinación de versión y método.
                    </li>
                ) : (
                    movimientos.map((m) => (
                        <FilaMovimiento 
                            key={m.move.name} 
                            movimiento={m}
                            version={version} 
                            metodo={metodo}   
                        />
                    ))
                )}        
            </ul>
        </div>
    )
}

export default TablaMovimientos