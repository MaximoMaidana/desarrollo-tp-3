function RasgosFisicos({ altura, peso }) {
    
    const alturaMetros = (altura / 10).toFixed(1);
    const pesoKilos = (peso / 10).toFixed(1);

    return (
        <div className="datos-biologicos">
            <div className="dato-fila">
                <strong>Altura:</strong> <span>{alturaMetros} m</span>
            </div>
            <div className="dato-fila">
                <strong>Peso:</strong> <span>{pesoKilos} kg</span>
            </div>
        </div>
    );
}
export default RasgosFisicos;