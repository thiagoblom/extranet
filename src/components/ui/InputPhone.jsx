import { forwardRef } from "react";
import { InputMask } from "primereact/inputmask";

const InputPhone = forwardRef(({ value, name = null, id = null, onChange = null, placeholder = '(99) 99999-9999', ...rest }, ref) => {
    const phoneMask = (val = '') => {
        const cleanedVal = val.replace(/\D/g, ''); // Remove non-numeric characters
        if (cleanedVal.length > 10) {
            return '(99) 99999-9999';
        } else {
            return '(99) 9999-9999?9';
        }
    };

    return <InputMask
                ref={ref}
                {...rest}
                mask={phoneMask(value || '')}
                value={value}
                name={name}
                id={id}
                onChange={onChange}
                placeholder={placeholder}
            />
});

export default InputPhone;