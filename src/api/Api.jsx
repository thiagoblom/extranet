import axios from "axios";

export const Cliente = async (id_carteira,id_cliente) => {
    const url = `${process.env.REACT_APP_API_URL}${id_carteira}/cliente/${id_cliente}`;    
    try{
        const response = await axios.get(url);        
        return response.data.data;
    }catch(error){
        console.error('Error fetching data:', error);
        return null;
    }
}

export const Contrato = async (id_carteira,id_cliente) => {
    const url = `${process.env.REACT_APP_API_URL}${id_carteira}/cliente/${id_cliente}/contrato`;
    try{
        const response = await axios.get(url);
        return response.data.data;
    }catch(error){
        console.error('Error fetching data:', error);
        return null;
    }
}

export const Telefone = async (id_carteira,id_cliente) => {
    const url = `${process.env.REACT_APP_API_URL}${id_carteira}/cliente/${id_cliente}/telefone`;
    try{
        const response = await axios.get(url);
        return response.data.data;
    }catch(error){
        console.error('Error fetching data:', error);
        return null;
    }
}

export const Ligacao = async (id_carteira,id_cliente) => {
    const url = `${process.env.REACT_APP_API_URL}${id_carteira}/cliente/${id_cliente}/ligacoes`;
    try{
        const response = await axios.get(url);
        return response.data.data;
    }catch(error){
        console.error('Error fetching data:', error);
        return null;
    }
}

export const Ocorrencia = async (id_carteira,id_cliente) => {
    const url = `${process.env.REACT_APP_API_URL}${id_carteira}/cliente/${id_cliente}/ocorrencia`;
    try{
        const response = await axios.get(url);
        return response.data.data;
    }catch(error){
        console.error('Error fetching data:', error);
        return null;
    }
}