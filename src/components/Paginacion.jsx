function Paginacion({nextUrl, previousUrl, cambiarPagina}){
    
    return(
        <div>
            <button 
                className="pagination-btn"
                disabled={!previousUrl}
                onClick={()=>cambiarPagina(previousUrl)}
            >
                Anterior
            </button>
            
            <button 
                className="pagination-btn"
                disabled={!nextUrl}
                onClick={()=>cambiarPagina(nextUrl)}
            >
                Siguiente
            </button>
        </div>
    )
}

export default Paginacion