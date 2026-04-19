import { format, parse } from "date-fns";
import { useState, useEffect } from "react"

interface HorariosProps{
    fecha: Date;
}

interface DatosHorarios{
    horaInicio: string;
    horaFin : string;
    idsSlots : string
}

export default function Horarios({fecha}: HorariosProps){

    const [horasDis, setHorasDis] = useState<DatosHorarios[]>([])
    const date = new Date()

    useEffect(() =>{
        const formated = format(fecha, "yyyy-MM-dd")
        fetch("http://localhost:8081/api/horarios/getPorFecha", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body : JSON.stringify({
                    "fecha" : formated,
                    "idProveedor" : 1,
                    "duracionServ" : 60

            })
        })
            .then(res => res.json())
            .then((data : DatosHorarios[]) =>{
                setHorasDis(data)
            })
        
    }, [fecha])


    return(
        <div className={"horasContainer"}>
            {horasDis && horasDis.map(item =>{
            
                const horaDate = parse(item.horaInicio, "HH:mm:ss", date);
                return (
                    <div className="horasDis" id={item.idsSlots} key={item.idsSlots}>
                    {format(horaDate, "hh:mm a")}
                    </div>
                );
            })}
        </div>
    )
}