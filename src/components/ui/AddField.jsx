import React from "react";
import { Controller } from "react-hook-form";
import { FloatLabel } from 'primereact/floatlabel';
import { Message } from "primereact/message";
import { Tooltip } from "primereact/tooltip";
import { FaInfoCircle } from "react-icons/fa";

const AddField = ({ 
    errors, 
    control, 
    name, 
    required,
    col = 12, 
    label, 
    children, 
    floatLabel = false, 
    hint,
    layoutHorizontal = false // NOVA PROP PARA CONTROLE
}) => {    

    const handleOnChange = (fieldOnChange, childrenOnChange) => (e) => {   
        let value;        
        if (Array.isArray(e.source) && Array.isArray(e.target)) {            
            value = { source: e.source, target: e.target };
        } else if (e?.target?.type === 'checkbox') {            
            value = e.target.checked;
        } else {
            value = e?.value || e.target?.value || (e?.target?.checked !== undefined ? e?.target?.checked : null) || '';
        }

        if (childrenOnChange) {
            childrenOnChange(e);
        } else {
            fieldOnChange(value);
        }
    };

    const handleValue = (children, field) => {        
        if (children !== undefined && children !== null){             
            return children;
        } else if (field !== undefined && field !== null){            
            return field;
        } else {
            return '';
        }
    };
    
    const isCheckbox = children.type && ((children.type.displayName === "Checkbox") || (children.type.displayName === "InputSwitch"));

    const el = () => {
        return (
            <Controller
                name={name}
                control={control}              
                rules={{ required: required === true ? 'Campo obrigatório' : required }}
                render={({ field }) => {                    
                    return React.cloneElement(children, {
                        ...children.props,
                        ...field,
                        key: children?.props?.key || name,
                        ...(isCheckbox && { checked: field.value }),
                        value: handleValue(children.value || children.props.value, field.value),
                        onChange: handleOnChange(field.onChange, children.props.onChange),
                        onSelect: children.props.onSelect
                    })}}
            />
        );
    };

    return (        
        <div 
            className={`field col-${col} md:col-${col}`}
            style={{
                display: "flex",
                flexDirection: layoutHorizontal ? "row" : "column",
                ...(layoutHorizontal && {alignItems:"center"}),
                ...(layoutHorizontal && {gap:"10px"})
            }}
        >
            {floatLabel
            ? <>
                <FloatLabel>
                    {el()}
                    {label && <label id={`${name}-label`} htmlFor={name} data-pr-tooltip={hint} data-pr-position="bottom">
                        {label}
                        {hint && <>&nbsp;<FaInfoCircle /></>}
                    </label>}
                    {hint && <Tooltip target={`#${name}-label`} />}
                    {errors[name] && <Message text={errors[name]} />}
                </FloatLabel>
              </>
            : <>
                {label && <label 
                    id={`${name}-label`} 
                    htmlFor={name} 
                    data-pr-tooltip={hint} 
                    data-pr-position="bottom"
                    style={{ whiteSpace: "nowrap" }} // Evita quebra de linha no label
                >
                    {label}
                    {hint && <>&nbsp;<FaInfoCircle style={{ color: "var(--primary-600)" }} /></>}
                </label>}
                {hint && <Tooltip target={`#${name}-label`} />}
                {el()}
              </>
            }            
            {errors?.[name] && <small className="p-error">{errors?.[name]?.message}</small>}
        </div>
    );    
}

export default AddField;