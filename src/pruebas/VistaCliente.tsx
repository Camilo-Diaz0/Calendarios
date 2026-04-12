import type { Dayjs } from "dayjs";
import Calendario from "./Calendario";
import dayjs from "dayjs";
import { useState } from "react";
import Horarios from "./Horarios";

export default function VistaCliente(){
    const [fecha, setFecha] = useState<Dayjs | null>(dayjs(new Date()));


    return(
        <div className="nose">
            <div>hola</div>
            <Calendario value={fecha} setValue={setFecha}></Calendario>
            <Horarios fecha={fecha}></Horarios>
        </div>
    )
}