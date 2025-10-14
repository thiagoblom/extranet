import { SelectButton } from "primereact/selectbutton";
import { forwardRef, useEffect, useState } from "react";

const SemanaSelect = forwardRef(({value,onChange,disableDom=true,readOnly},ref)=> {    
    const [val,setVal] = useState(value||[1,2,3,4,5]);
    const handleChange = (e, itemValue) => {
        setVal(e.value);

        if (onChange) {
            onChange({value: e.value});
        }
    };

    const diasSemana = [
        {value:0,label:"Dom",disabled:disableDom},
        {value:1,label:"Seg"},
        {value:2,label:"Ter"},
        {value:3,label:"Qua"},
        {value:4,label:"Qui"},
        {value:5,label:"Sex"},
        {value:6,label:"Sáb"},
    ]

    return (
        <SelectButton 
            readOnly={readOnly}
            style={{padding:"0px"}}
            ref={ref}
            value={val}
            multiple            
            optionValue="value"
            onChange={handleChange}
            optionLabel="label"            
            className="semana-select"
            options={diasSemana} />
    )
})

export default SemanaSelect;