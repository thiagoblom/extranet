import React, { createContext, useState } from 'react';

export const ClienteContext = createContext({});

export const ClienteProvider = ({ children }) => {
    const [clienteData, setClienteData] = useState({});

    return (
        <ClienteContext.Provider value={{ clienteData, setClienteData }}>
            {children}
        </ClienteContext.Provider>
    );
};
