import React, { forwardRef } from 'react';
import { MultiSelect } from 'primereact/multiselect';

const MultiSelectBR = forwardRef((props,ref)=> {
    return (
        <MultiSelect 
            ref={ref}
            {...props}    
            maxSelectedLabels={props.maxSelectedLabels || 0}        
            selectedItemsLabel={props.selectedItemsLabel || "{0} selecionados"} // valor padrão se não for passado
        />
    );
});

export default MultiSelectBR;
