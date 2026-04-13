import React, { useState, useEffect } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { isSameDay, parseISO } from 'date-fns';
import { CircularProgress } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { es } from 'date-fns/locale';

interface CalendarioProps{
    value: Date;
    setValue: React.Dispatch<React.SetStateAction<Date>>
}
interface DatosFechas{
    fecha: string
}

function Calendario({value, setValue} : CalendarioProps){
    const [fechasDis, setFechasDis] = useState<Date[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() =>{
        setTimeout(() =>{

            fetch("/datosFakes/fechasDisp.json")
                .then(res => res.json())
                .then((data: DatosFechas[]) => {
                    const fechas = data.map((item) => parseISO(item.fecha))
                    setFechasDis(fechas)
                    setLoading(false)
                })
        }, 1000)
    }, [])

    return(
        <div >
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={es}>
                <DateCalendar
                    className='nose'
                    value={value} 
                    onChange={newValue => {
                        if(newValue && !isSameDay(value, newValue)){
                            setValue(newValue)
                        }
                    }}
                    disablePast 
                    views={['month','day']}
                    loading={loading}
                    renderLoading={()=><CircularProgress></CircularProgress>}
                    shouldDisableDate={(date) => {
        
                        return !fechasDis.some(
                        (d) => isSameDay(d, date)
                        );
                    }}
                    sx={{
                        // transform: 'scale(1.2)',
                        // transformOrigin: 'top left',
                        "& .MuiPickerDay-root": {
                            fontSize: "0.92rem", 
                            fontWeight: "bold"
                            
                        },
                    }}
                    
                />
            </LocalizationProvider>
        </div>
    )
}

export default Calendario