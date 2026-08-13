import { useState } from "react";

function GaleriaSprites({ sprites, nombre }) {
    
    const listaDeImagenes = [];
    
    if (sprites.front_default) listaDeImagenes.push({ url: sprites.front_default, label: "Predeterminado Frontal" });
    if (sprites.back_default) listaDeImagenes.push({ url: sprites.back_default, label: "Predeterminado Trasero" });
    if (sprites.front_shiny) listaDeImagenes.push({ url: sprites.front_shiny, label: "Shiny Frontal" });
    if (sprites.back_shiny) listaDeImagenes.push({ url: sprites.back_shiny, label: "Shiny Trasero" });
    
    
    if (sprites.front_female) listaDeImagenes.push({ url: sprites.front_female, label: "Femenino Frontal" });
    if (sprites.back_female) listaDeImagenes.push({ url: sprites.back_female, label: "Femenino Trasero" });

    const [indiceActual, setIndiceActual] = useState(0);

    if (listaDeImagenes.length === 0) return <p>No hay imágenes disponibles.</p>;

    const irAlSiguiente = () => {
        setIndiceActual((prev) => (prev + 1) % listaDeImagenes.length);
    };

    const irAlAnterior = () => {
        setIndiceActual((prev) => (prev - 1 + listaDeImagenes.length) % listaDeImagenes.length);
    };

    return (
        <div className="galeria-sprites">
            <div className="visor-imagen">
                <img 
                    className="sprite-principal"
                    src={listaDeImagenes[indiceActual].url} 
                    alt={`${nombre} - ${listaDeImagenes[indiceActual].label}`} 
                />
                <p style={{ color: "var(--pokedex-label-mutado)", fontSize: "0.9rem", textAlign: "center", marginTop: "5px" }}>
                    {listaDeImagenes[indiceActual].label}
                </p>
            </div>
            
            {listaDeImagenes.length > 1 && (
                <div className="controles-galeria">
                    <button className="btn-galeria" onClick={irAlAnterior}>◀</button>
                    <span className="contador-carrusel">
                        {indiceActual + 1} / {listaDeImagenes.length}
                    </span>
                    <button className="btn-galeria" onClick={irAlSiguiente}>▶</button>
                </div>
            )}
        </div>
    );
}

export default GaleriaSprites;