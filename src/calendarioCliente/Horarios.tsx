import dayjs, { Dayjs } from "dayjs"
import { useState, useEffect } from "react"

interface HorariosProps{
    fecha: Dayjs;
}

interface DatosHorarios{
    fecha: string;
    horarios: string[]
}

export default function Horarios({fecha}: HorariosProps){

    const [horasDis, setHorasDis] = useState([])

    useEffect(() =>{
        
        fetch("/datosFakes/horariosDisp.json")
            .then(res => res.json())
            .then(data =>{
                const dato = data.find((item: DatosHorarios) => item.fecha === fecha.format("YYYY-MM-DD"))
                if(dato){
                    setHorasDis(dato.horarios)
                }
            })
        
    }, [fecha])


    return(
        <div className={"horasContainer"}>
            {horasDis && horasDis.map(hora =>(
                <div className={"horasDis"}> {dayjs(hora, "HH:mm").format("hh:mm a")}</div>
            ))}
        </div>
    )
}