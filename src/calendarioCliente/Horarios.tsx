import { format, parse } from "date-fns";
import { useState, useEffect } from "react"

interface HorariosProps{
    fecha: Date;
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
                const dato = data.find((item: DatosHorarios) => item.fecha === format(fecha, "yyyy-MM-dd"))
                if(dato){
                    setHorasDis(dato.horarios)
                }
            })
        
    }, [fecha])


    return(
        <div className={"horasContainer"}>
            {horasDis && horasDis.map(hora =>{
                const horaDate = parse(hora, "HH:mm", new Date());
                return (
                    <div className="horasDis">
                    {format(horaDate, "hh:mm a")}
                    </div>
                );
            })}
        </div>
    )
}