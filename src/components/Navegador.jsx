import { NavLink } from "react-router-dom";
import "../styles/Navegador.css"

function Navegador (){
    return(
        <nav className="navegador">
            <div className="nav-marca">
                <span className="nav-titulo ">POKÉDEX</span>
            </div>
            <div className="nav-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                    Inicio
                </NavLink>
                <NavLink
                    to="/comparar"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                    Comparar
                </NavLink>
            </div>
        </nav>
        
    )
}

export default Navegador 