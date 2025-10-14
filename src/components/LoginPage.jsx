import React, { useState, useEffect } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
// import 'primeicons/primeicons.css';
import './LoginPage.css';
import { useNavigate } from 'react-router-dom';
import ApiService from '../api/ApiService';
import { Message } from 'primereact/message';
import { MdOutlineLogin } from "react-icons/md";
import ProgressLoading from "./ProgressLoading";
import { Controller, useForm } from 'react-hook-form';

const LoginPage = () => {
    const [isAnimating, setIsAnimating] = useState(true);
    const [loading,setLoading] = useState(false);
    const {register, handleSubmit, formState:{errors}, control} = useForm();
    const [error,setError] = useState('');
    const [renew,setRenew] = useState(false);
    const [version,setVersion] = useState();
    
    const apiService = new ApiService();
    const navigate = useNavigate();    

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAnimating(false);
        }, 1500);
        
        buscaVersao();

        return () => clearTimeout(timer);
    }, []);

    const buscaVersao = async()=>{
        const resp = await fetch(`/version.conf?cache_buster=${new Date().getTime()}`);    
        if (resp.ok){
            setVersion(await resp.text());
        }
    }

    const login = async (data) => {
        setLoading(true);
        setError('');
        data['versao'] = version;
        const response = await apiService.post('/login',data);
        if (response.status_code === 200){
            Object.keys(localStorage).forEach(function(key){
                if (key.indexOf('aba_') > -1){
                    localStorage.removeItem(key);
                }
            });
            localStorage.setItem('id_usuario',response.data.data.id_usuario);
            localStorage.setItem('token',response.data.data.token);
            localStorage.setItem('dados_usuario',JSON.stringify(response.data.data));
            navigate("/");
        }else if(response.status_code === 203 ){
            setRenew(true);
        }else{
            setError(response?.message || response.data);
        }
        setLoading(false);
        return false;
    }

    return (
        <div className={`login-page ${isAnimating ? 'animating' : ''}`}>
            <div className="login-left" >
                <div className='flex flex-column'>
                    <div className='flex justify-content-center'><h1 style={{color:"#005EA3",fontSize:"50px"}}>Extranet BLBPO</h1></div>
                    <div className='flex justify-content-center'><img src="assets/images/logo_login.png"  alt="Logo" className="login-logo" /></div>
                </div>
            </div>
            <div className="login-right">
                <form className="login-form flex flex-column" onSubmit={handleSubmit(login)}>
                    <h2>Bem vindo</h2>                    
                    <div className="flex align-items-center md:col-12">                        
                        <label htmlFor="login" className='md:col-4 text-right'>Usuário</label>
                        <div className='md:col-8'>
                            <InputText {...register('login',{required:"Campo obrigatório"})}/>
                        </div>                        
                    </div>
                    {errors.login && <Message text={errors.login?.message} severity='error'/>}
                    <div className="flex align-items-center md:col-12">
                        <label htmlFor="senha" className='md:col-4 text-right'>Senha</label>
                        <div className='md:col-8'>
                            <InputText type='password' {...register('senha',{required:"Campo obrigatório"})} />
                        </div>
                    </div>   
                    {errors.senha && <Message text={errors.senha?.message} severity='error'/>}  
                    {renew && 
                        <>
                            <div className="flex align-items-center md:col-12">
                                <label htmlFor="senha" className='md:col-4 text-right'>Nova Senha</label>
                                <div className='md:col-8'>   
                                    <Controller
                                        name="novasenha"
                                        control={control}
                                        rules={{required:"Campo obrigatório"}}
                                        render={({ field }) => (
                                            <Password
                                                {...field}
                                            />
                                        )}
                                    />
                                </div>
                            </div>  
                            {errors.novasenha && <Message text={errors.novasenha?.message} severity='error'/>} 
                            <div className="flex align-items-center md:col-12">
                                <label htmlFor="senha" className='md:col-4 text-right'>Repita a Senha</label>
                                <div className='md:col-8'>
                                    <InputText type='password' {...register('novasenha2',{required:"Campo obrigatório"})} />
                                </div>
                            </div>
                            {errors.novasenha2 && <Message text={errors.novasenha2?.message} severity='error'/>}   
                        </>
                    }                    
                    { loading
                        ? (<ProgressLoading/>)
                        : (<div className='flex align-items-center justify-content-center'>                        
                            <Button type="submit" icon={<MdOutlineLogin />} size="large" label="Login" className="p-button-success" />
                        </div>)
                    }
                    {error && <Message className='mt-2' text={error} severity='error'/>}
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
