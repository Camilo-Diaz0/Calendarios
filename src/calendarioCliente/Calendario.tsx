import React, { useState, useEffect } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs, { Dayjs } from 'dayjs';
import { CircularProgress } from '@mui/material';

interface CalendarioProps{
    value: Dayjs;
    setValue: React.Dispatch<React.SetStateAction<Dayjs>>
}
interface DatosFechas{
    fecha: string
}

function Calendario({value, setValue} : CalendarioProps){
    const [fechasDis, setFechasDis] = useState<Dayjs[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() =>{
        setTimeout(() =>{

            fetch("/datosFakes/fechasDisp.json")
                .then(res => res.json())
                .then(data => {
                    const fechas = data.map((item:DatosFechas) => dayjs(item.fecha))
                    setFechasDis(fechas)
                    setLoading(false)
                })
        }, 1000)
    }, [])

    return(
        <div >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                    className='nose'
                    value={value} 
                    onChange={newValue => {
                        if(newValue && !value.isSame(newValue, "day")){
                            setValue(newValue)
                        }
                    }}
                    disablePast 
                    views={['month','day']}
                    loading={loading}
                    renderLoading={()=><CircularProgress></CircularProgress>}
                    shouldDisableDate={(date) => {
        
                        return !fechasDis.some(
                        (d) => d.isSame(date, "day")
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