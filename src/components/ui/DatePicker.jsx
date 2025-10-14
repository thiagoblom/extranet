import React, { forwardRef, useEffect, useState } from 'react';
import { Calendar } from 'primereact/calendar';

const DatePicker = forwardRef(({ value, onChange, ...props }, ref) => {
    const [date, setDate] = useState(null);

    // Função para converter uma string no formato "yyyy-mm-dd" para um objeto Date
    const parseStringToDate = (dateString) => {
        if (!dateString) return null;
        const [year, month, day] = dateString.split('-').map(Number);
        return new Date(year, month - 1, day); // Mês é base 0 no JavaScript
    };

    // Função para converter um objeto Date em string no formato "yyyy-mm-dd"
    const formatDateToString = (date) => {        
        if (!date) return '';
        const year = String(date.getFullYear());
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Mês é base 0
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // Função para formatar a data no formato "dd/mm/yyyy" para exibição
    const formatDateToDisplay = (date) => {
        if (!date) return '';
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear());
        return `${day}/${month}/${year}`;
    };

    useEffect(() => {
        // Converte o valor inicial para o formato Date ao carregar
        if (value) {
            setDate(parseStringToDate(value));
        }
    }, [value]);

    const handleChange = (e) => {
        const selectedDate = e.value;
        setDate(selectedDate);

        // Converte o valor selecionado em string no formato "yyyy-mm-dd" e chama o onChange
        const dateString = formatDateToString(selectedDate);
        if (onChange) {
            onChange({ value: dateString });
        }
    };

    return (
        <Calendar
            ref={ref}
            {...props}
            value={date} // Valor em formato Date para o componente
            onChange={handleChange}
            dateFormat="dd/mm/yy" // Exibe a data no formato dd/mm/yyyy
            showIcon // Mostra um ícone de calendário
            placeholder="Selecione a data"
        />
    );
});

export default DatePicker;