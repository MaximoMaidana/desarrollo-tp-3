function ReproductorGrito({ cries }) {
    if (!cries || !cries.latest) return null;

    const reproducirGrito = () => {
        const audio = new Audio(cries.latest);
        audio.volume = 0.5;
        audio.play().catch(err => console.error("Error playing audio:", err));
    };

    return (
        <div className="bloque-grito" style={{ textAlign: "center", marginTop: "15px" }}>
            <button className="btn-grito" onClick={reproducirGrito} style={{ margin: "0 auto" }}>
                🔊 Escuchar Grito
            </button>
        </div>
    );
}
export default ReproductorGrito;