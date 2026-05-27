function RasgosFisicos({ altura, peso }) {
    
    const alturaMetros = (altura / 10).toFixed(1);
    const pesoKilos = (peso / 10).toFixed(1);

    return (
        <div className="bloque-rasgos">
            <p><strong>Altura:</strong> {alturaMetros} m</p>
            <p><strong>Peso:</strong> {pesoKilos} kg</p>
        </div>
    );
}
export default RasgosFisicos;