import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import axios from "axios"
import Index from "./pages/Index"
import Movimientos from "./pages/Movimientos"
import PokemonDetalle from "./pages/PokemonDetalle"
import Navegador from "./components/Navegador"
import Comparador from "./pages/Comparador"
function App(){
  return(
    <div>
      <BrowserRouter>
        <Navegador/>
        <Routes>
          <Route path="/"  element={<Index />}/>
          <Route path="/pokemon/:name"  element={<PokemonDetalle/>}/>
          <Route path="/pokemon/:name/movimientos" element={<Movimientos/>}></Route>
          <Route path="/comparador" element={<Comparador />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App