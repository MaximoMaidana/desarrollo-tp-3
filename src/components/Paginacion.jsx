function Paginacion({nextUrl, previousUrl, cambiarPagina}){
    
    return(
        <div className="paginacion">
            <button 
                className="paginacion-btn"
                disabled={!previousUrl}
                onClick={()=>cambiarPagina(previousUrl)}
            >
                Anterior
            </button>
            
            <button 
                className="paginacion-btn"
                disabled={!nextUrl}
                onClick={()=>cambiarPagina(nextUrl)}
            >
                Siguiente
            </button>
        </div>
    )
}

export default Paginacion