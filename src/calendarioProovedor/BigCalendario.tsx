import { format, getDay, parse, parseISO, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";
import { useEffect, useState } from "react";
import { Calendar, dateFnsLocalizer, Views, type View } from "react-big-calendar"
import "react-big-calendar/lib/css/react-big-calendar.css"

interface EventosType{
    title: string;
    start: Date;
    end: Date;
    estado: string
}
interface HorasProvType{
    fecha: string;
    hora: string;
    estado: string;
}

const locales = { es };
const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales
})

export default function BigCalendario(){

    const [eventos, setEventos] = useState<EventosType[]>([])
    const [view, setView] = useState<View>("month")
    const [fecha, setFecha] = useState(new Date())

    useEffect(() =>{
        fetch("/datosFakes/horariosProv.json")
            .then(res => res.json())
            .then(data =>{
                const evs = mapHorariosToEventos(data);
                setEventos(evs);
            })
    }, [])

    return(
        <div className="containerBigCal">
            <Calendar
                localizer={localizer}
                startAccessor="start"
                endAccessor="end"
                selectable
                date={fecha}
                onSelectSlot={newSelect => {
                    if(newSelect.slots.length === 1 ){
                        setFecha(newSelect.start)
                        setView(Views.DAY)
                    }
                }}
                onSelectEvent={() => alert("aca evento para modificar cositas")}

                events={eventos}
                // views={["month", "week", "day"]}
                view={view}
                onView={newView => setView(newView)}
                onNavigate={newDate => setFecha(newDate)}
                eventPropGetter={(event) =>({
                    style: {
                        // backgroundColor: "#fff"
                        backgroundColor : event.estado == "Disponible" ? "#35a7d439" : "#00a63d53",
                        border: `1.5px solid ${event.estado == "Disponible" ? "#35a7d4" : "#00a63d"}`,
                        color: event.estado == "Disponible" ? "#35a7d4" : "#00a63d",
                        fontWeight: "bold",

                    }
                })}
                style={{ height: 650 }}
            />
        </div>
    )
}

function mapHorariosToEventos(data: HorasProvType[]) {
  return data.flatMap(item =>{

      const fechaBase = parseISO(item.fecha);
      const start = parse(item.hora, "HH:mm", fechaBase);
      const end = parse(item.hora, "HH:mm", fechaBase);
      end.setMinutes(end.getMinutes() + 59); // duración aprox 1h

      return {
        title: `${item.estado} ${item.hora}`,
        start,
        end,
        estado: item.estado
      
        }
    });
}