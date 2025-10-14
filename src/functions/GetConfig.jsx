
// const GetConfig = (id_carteira,no=null) => {

//     const d = localStorage.getItem(`config_${id_carteira}`);
//     const j = JSON.parse(d);

// }

const GetConfig = (localStorageKey, configPath=null) => {    
    const configString = localStorage.getItem(`config_${localStorageKey}`);
    if (!configString) {
        // console.error(`No configuration found for key: ${localStorageKey}`);
        return null;
    }

    const config = JSON.parse(configString);

    if (!configPath){
        return config;
    }
    
    const pathSegments = configPath.split('.');

    let value = config;
    for (const segment of pathSegments) {
        value = value[segment];
        if (value === undefined) {
            // console.error(`Invalid configuration path: ${configPath}`);
            return null;
        }
    }

    return value;
}

export const GetView = (id_carteira,chave,def=false) => {
    return GetConfig(id_carteira,'visualizacao')?.[chave]||def
}

export default GetConfig;