import Calendario from "./Calendario";
import { useState } from "react";
import Horarios from "./Horarios";

export default function VistaCliente(){
    const [fecha, setFecha] = useState<Date>(new Date());


    return(
        <div className="nose">
            <div>hola</div>
            <Calendario value={fecha} setValue={setFecha}></Calendario>
            <Horarios fecha={fecha}></Horarios>
        </div>
    )
}