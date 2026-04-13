
import { useState } from 'react'
import './App.css'
import VistaCliente from './calendarioCliente/VistaCliente'
import BigCalendario from './calendarioProovedor/BigCalendario'




function App() {
  const [isProv, setIsProv] = useState<boolean>(false);
  return (
    <div className={"containerApp"}>
      <button className={"horasDis"} onClick={() => setIsProv(!isProv)}>{!isProv ? "Cambiar a Provedor" : "Cambiar a Cliente"}</button>
      
      {!isProv && <VistaCliente></VistaCliente>}
      {isProv && <BigCalendario></BigCalendario>}
    </div>
  )
}

export default App
