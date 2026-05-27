import GaleriaSprites from "./GaleriaSprites";
import RasgosFisicos from "./RasgosFisicos";
import ReproductorGrito from "./ReproductorGrito";


function PokemonPerfil({ datos }) {
    return (
        <div className="tarjeta-ficha-pokemon">
            <GaleriaSprites sprites={datos.sprites} nombre={datos.name} />
            <hr className="separador-ficha" />
            <RasgosFisicos altura={datos.height} peso={datos.weight} />
            <hr className="separador-ficha" />
            <ReproductorGrito cries={datos.cries} />
        </div>
    );
}

export default PokemonPerfil;