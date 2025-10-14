import React from 'react';
import { Column } from 'primereact/column';

const ColumnFilter = ({ field, ...rest }) => {    
    return (
        <Column
            field={field}
            header="Teste"
            filter
        />
    );
};

export default ColumnFilter;
