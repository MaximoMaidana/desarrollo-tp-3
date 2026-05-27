import { ImSpinner8 } from "react-icons/im";
import "../styles/Loading.css"
function Loading(){
    return(
        <div className="loading-container">
            <ImSpinner8 className="spinner-icono" />
            <p>Cargando...</p>
        </div>
    )
}

export default Loading