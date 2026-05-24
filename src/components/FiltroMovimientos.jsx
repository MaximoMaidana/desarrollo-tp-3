
function FiltroMovimientos({setVersion, version, setMetodo, metodo}){

    return(
        <div className="filtros-container">
            <div className="filtro">
                <label htmlFor="select-version" className="filtro-label">
                    Juego / Versión:
                </label>
                <select 
                    className="filtro-select"
                    id="select-version"
                    value={version} 
                    onChange={(e) => setVersion(e.target.value)}
                >
                    <optgroup label="Generación 9">
                        <option value="scarlet-violet">Escarlata / Púrpura</option>
                    </optgroup>
                    <optgroup label="Generación 8">
                        <option value="legends-arceus">Leyendas: Arceus</option>
                        <option value="brilliant-diamond-shining-pearl">Diamante Brillante / Perla Reluciente</option>
                        <option value="sword-shield">Espada / Escudo</option>
                    </optgroup>
                    <optgroup label="Generación 7">
                        <option value="lets-go-pikachu-lets-go-eevee">Let's Go Pikachu / Eevee</option>
                        <option value="ultra-sun-ultra-moon">Ultra Sol / Ultra Luna</option>
                        <option value="sun-moon">Sol / Luna</option>
                    </optgroup>
                    <optgroup label="Generación 6">
                        <option value="omega-ruby-alpha-sapphire">Rubí Omega / Zafiro Alfa</option>
                        <option value="x-y">X / Y</option>
                    </optgroup>
                    <optgroup label="Generación 5">
                        <option value="black-2-white-2">Negro 2 / Blanco 2</option>
                        <option value="black-white">Negro / Blanco</option>
                    </optgroup>
                    <optgroup label="Generación 4">
                        <option value="heartgold-soulsilver">Oro HeartGold / Plata SoulSilver</option>
                        <option value="platinum">Platino</option>
                        <option value="diamond-pearl">Diamante / Perla</option>
                    </optgroup>
                    <optgroup label="Generación 3">
                        <option value="firered-leafgreen">Rojo Fuego / Verde Hoja</option>
                        <option value="emerald">Esmeralda</option>
                        <option value="ruby-sapphire">Rubí / Zafiro</option>
                    </optgroup>
                    <optgroup label="Generación 2">
                        <option value="crystal">Cristal</option>
                        <option value="gold-silver">Oro / Plata</option>
                    </optgroup>
                    <optgroup label="Generación 1">
                        <option value="yellow">Amarillo</option>
                        <option value="red-blue">Rojo / Azul</option>
                    </optgroup>
                </select>
            </div>
            <div className="filtro">
                <label htmlFor="select-metodo" className="filtro-label">
                    Método de obtención:
                </label>
                <select 
                    className="filtro-select"
                    id="select-metodo"
                    value={metodo} 
                    onChange={(e) => setMetodo(e.target.value)}
                >
                    <option value="level-up">Subiendo de Nivel</option>
                    <option value="machine">Por MT / MO</option>
                    <option value="egg">Movimiento Huevo</option>
                    <option value="tutor">Tutor de Movimientos</option>
                    <option value="form-change">Al cambiar de Forma</option>
                    <option value="xd-shadow">Movimiento Oscuro (Shadow)</option>
                    <option value="colosseum-purification">Por Purificación</option>
                </select>
            </div>
        </div>
    )
}

export default FiltroMovimientos