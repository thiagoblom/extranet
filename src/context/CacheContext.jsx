import {createContext, useState} from 'react';

const CacheContext = createContext({});

const CacheProvider = ({children}) => {
    const [cache,setCache] = useState(null);

    return (
        <CacheContext.Provider value={{cache,setCache}}>
            {children}
        </CacheContext.Provider>
    )
}

export {CacheContext, CacheProvider};