import React, { useState, useEffect } from 'react';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './LoginPage.css';
import { useNavigate } from 'react-router-dom';
import ApiService from '../api/ApiService';

const LogoutPage = () => {
    const apiService = new ApiService();
    const navigate = useNavigate();  
    const [version,setVersion] = useState();

    const versao = async () => {
        const resp = await fetch(`/version.conf?cache_buster=${new Date().getTime()}`);
        if (resp.ok){
            setVersion(await resp.text());
        }
    }

    const logout = async() => {
        const r = await apiService.delete("/login/current",{versao:version},false);
        if ((r.status_code === 200) || (r.status_code === 404)){            
            localStorage.setItem('id_usuario',null);
            localStorage.setItem('token',null);
            localStorage.setItem('dados_usuario',null);
            navigate('/login');
        }
    }

    useEffect(() => {
        versao();
        logout();
    }, []);

    return (
        <>
        </>
    );
};

export default LogoutPage;
