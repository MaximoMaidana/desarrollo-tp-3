import GaleriaSprites from "./GaleriaSprites";
import RasgosFisicos from "./RasgosFisicos";
import ReproductorGrito from "./ReproductorGrito";

function PokemonPerfil({ datos }) {
    return (
        <div className="tarjeta-detalle tarjeta-perfil-estirada">
            <GaleriaSprites sprites={datos.sprites} nombre={datos.name} />
            <RasgosFisicos altura={datos.height} peso={datos.weight} />
            <ReproductorGrito cries={datos.cries} />
        </div>
    );
}

export default PokemonPerfil;