import { useForm } from "react-hook-form";
import ApiService from "../../api/ApiService";
import { useMessage } from "../../context/MessageContext";
import { Card } from "primereact/card";
import AddField from "../../components/ui/AddField";
import MultiSelectBR from "../../components/ui/MultiSelectBR";
import { Button } from "primereact/button";
import { FaPlay, FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import SelectCarteira from "../../components/ui/SelectCarteira";
import { Calendar } from "primereact/calendar";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { TemplateData, TemplatePriUltNome } from "../../components/ui/Sistema/TemplatesColumn";
import { FormatTelefone, MaskCPF } from "../../functions/Format";
import { Discadores } from "../../config/Constants";
import { Dialog } from "primereact/dialog";
import LoadingPage from "../../components/ui/LoadingPage";
import MonoAudioPlayer from "../../components/ui/MonoAudioPlayer";

const BuscaLigacoes = () => {
    const {control,errors,handleSubmit} = useForm();
    const apiService = new ApiService();
    const {message} = useMessage();
    const [usuario,setUsuario] = useState();
    const [result,setResult] = useState();
    const [audioSrc,setAudioSrc] = useState('');
    const [dadosGrav,setDadosGrav] = useState();
    const [loading,setLoading] = useState(false);
    const dadosUsu = JSON.parse(localStorage.getItem('dados_usuario')) || {};

    const buscaDados = async () => {
        setLoading(true);
        const u = await apiService.get('usuario_lista?status=true');
        setLoading(false);
        if (u.success){
            setUsuario(u.data);
        }else{
            message('Erro ao buscar usuário',u?.message,'error');
        }
    }

    useEffect(()=>{
        buscaDados();
    },[]);

    const submit = async (data) => {
        setLoading(true);
        const r = await apiService.get('reports/discador/busca-ligacoes',data);
        setLoading(false);
        if (r.success){
            setResult(r.data);
        }else{
            message('Erro ao buscar ligações',r?.message,'error');
        }
    }

    const form = () => {
        return (<form className="formgrid grid" onSubmit={handleSubmit(submit)}>
            <AddField col={3} control={control} errors={errors} label="Carteira" name="id_carteira" required={true}>
                <SelectCarteira id_carteiras={dadosUsu.carteira}  />
            </AddField>            
            <AddField col={3} control={control} errors={errors} label="Período" name="data" required={true}>
                <Calendar
                    className='w-full'
                    selectionMode="range"
                    readOnlyInput
                    showButtonBar            
                    hideOnRangeSelection />
            </AddField>
            <AddField col={3} control={control} errors={errors} label="Usuário" name="id_usuario">
                <MultiSelectBR
                    filter
                    options={usuario}
                    optionValue="id_usuario"
                    optionLabel="nome"
                    showClear
                    className="w-full"
                />
            </AddField>            
            <AddField col={2} control={control} errors={errors} label="CPF/CNPJ" name="cpf">
                <InputText />
            </AddField>            
            <Button style={{height:"35px",marginTop:"26px"}} type="submit" label="" icon={<FaSearch/>} />
        </form>)
    }

    const dataBodyDiscador = (row)=> {
        const d = Discadores.LISTA.find(f=>f.value == row.discador);     
        const bp = <Button size="small" style={{padding: "3px",width:"25px"}} icon={<FaPlay/>} type="button" onClick={()=>play(row)}></Button>;
        if (!d){
            return row.discador;
        }else{
            return <div style={{whiteSpace:"nowrap"}}>{d?.label} {bp}</div>
        }        
    }

    const play = async (row) => {
        let url;
        if (row.discador == 'I'){
            url = `izzycall/gravacao/${row.gravacao}`;
        }else if (row.discador == '3'){
            url = row.gravacao;
        }
        const r = await apiService.blob(url);
        const d = Discadores.LISTA.find(f=>f.value == row.discador);
        if (r.success){
            const audioUrl = window.URL.createObjectURL(r.data);
            setAudioSrc(audioUrl);
            setDadosGrav([
                {label:"Gravação",value:row.gravacao},
                {label:"Duração",value:row.duracao+"s"},
                {label:"Discador",value:d?.label},
                {label:"Campanha",value:row.campanha},
            ]);
        }else{
            message('Erro ao buscar gravação',r?.message,'error');
        }
    }

    return <>
        <Card title="Busca de ligações">
            {loading && <LoadingPage />}
            {form()}
            <Dialog header="Audio" visible={audioSrc!==''} onHide={()=>setAudioSrc('')}>
                {audioSrc && 
                <>
                <DataTable size="small" value={dadosGrav}>
                    <Column style={{background:"black",color:'white'}} field="label"/>
                    <Column field="value"/>
                </DataTable>
                <hr/>
                <MonoAudioPlayer
                    key={audioSrc}        // pode ser o Blob retornado do apiService.blob(...) ou a URL criada
                    src={audioSrc}        // pode ser o Blob retornado do apiService.blob(...) ou a URL criada
                    details={dadosGrav}   // [{label, value}, ...] (opcional)
                    forceMono={true}
                    showToggle={true}
                />
                </>
                }
            </Dialog>
            {result && <DataTable value={result} size="small">                    
                    <Column field="cliente.nom_clien" header="Cliente" />
                    <Column field="cliente.des_cpf" header="CPF/CNPJ" body={(row)=>MaskCPF(row?.cliente?.des_cpf)} />
                    <Column field="discador" header="Discador" body={dataBodyDiscador} />
                    {/* <Column field="origem" header="Sentido" body={(e)=>e?.sentido||'Ativa'} /> */}
                    <Column field="data_ligacao" header="Data"  body={TemplateData} />
                    <Column field="ddd_telefone" header="Telefone"  body={(e)=>FormatTelefone(`${e.ddd}${e.telefone}`)} />
                    <Column field="campanha" header="Campanha" />
                    <Column field="status_central" header="Status" />
                    <Column field="usuario.nome" header="Usuário" body={TemplatePriUltNome} />
                    <Column field="uid" header="Uniqueid" />
                    <Column field="duracao" header="Duração" body={(row)=>`${row.duracao}s`} />
                    <Column field="rota" header="Rota" />
                </DataTable>}
        </Card>
    </>;
}

export default BuscaLigacoes;