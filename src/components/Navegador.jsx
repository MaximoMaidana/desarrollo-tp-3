import { NavLink } from "react-router-dom";
import "../styles/Navegador.css"
import HomeIcon from "../assets/iconos/home.svg?react";

function Navegador (){
    return(
        <nav className="navegador">
            <NavLink
                to="/"
                className={({ isActive }) => `nav-item nav-inicio ${isActive ? "active" : ""}`}
                title="Ir al Inicio"
            >
                <HomeIcon />
            </NavLink>
            <NavLink
                to="/comparador"
                className={({ isActive }) => `nav-item nav-comparar ${isActive ? "active" : ""}`}
            >
                Comparar
            </NavLink>
        </nav>
    )
}

export default Navegador 