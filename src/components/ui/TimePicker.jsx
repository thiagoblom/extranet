import React, { forwardRef, useEffect, useState } from 'react';
import { Calendar } from 'primereact/calendar';

const TimePicker = forwardRef(({ value, onChange, ...props }, ref) => {
    const [time, setTime] = useState(null);

    // Função para converter um horário em string para um objeto Date
    const parseTimeToDate = (timeString) => {
        if (!timeString) return null;
        const [hours, minutes, seconds] = timeString.split(':').map(Number);
        const now = new Date();
        now.setHours(hours, minutes, seconds || 0, 0); // Define os milissegundos como 0
        return now;
    };

    // Função para converter um objeto Date em string no formato "HH:mm:ss"
    const formatDateToTimeString = (date) => {
        if (!date) return '';
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    };

    useEffect(() => {
        // Converte o valor inicial para o formato Date ao carregar
        if (value) {
            setTime(parseTimeToDate(value));
        }
    }, [value]);

    const handleChange = (e) => {
        const selectedDate = e.value;
        setTime(selectedDate);

        // Converte o valor selecionado em string e chama o onChange
        const timeString = formatDateToTimeString(selectedDate);
        if (onChange) {
            onChange({ value: timeString });
        }
    };

    return (
        <Calendar
            ref={ref}
            {...props}
            value={time} // Valor em formato Date para o componente
            onChange={handleChange}
            timeOnly
            hourFormat="24"
        />
    );
});

export default TimePicker;
