import dayjs from "dayjs"
import { useState, useEffect } from "react"


export default function Horarios({fecha}){

    const [horasDis, setHorasDis] = useState([])

    useEffect(() =>{
        
        fetch("/datosFakes/horariosDisp.json")
            .then(res => res.json())
            .then(data =>{
                const dato = data.find((item) => item.fecha === fecha.format("YYYY-MM-DD"))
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