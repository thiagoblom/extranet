import { useEffect,useState } from "react";
import ApiService from "../../../api/ApiService";
import { Dropdown } from "primereact/dropdown";
import { Tag } from "primereact/tag";
import { ConstTel } from "../../../config/Constants";
import { forwardRef } from "react";

const SelectTelefoneEmail = forwardRef(({ id_carteira, id_cliente, telefone, value, onChange, ...props }, ref) => {
    const [data,setData] = useState(null);
    const [tel,setTel] = useState(null);
    const [email,setEmail] = useState(null);
    
    const apiService = new ApiService();

    useEffect(()=>{
        const buscaDados = async () => {
            const t = await apiService.get(`${id_carteira}/cliente/${id_cliente}/telefone`);
            if (t.success){
                setTel(t.data);
            }
            if (telefone){                
                const defaultPhone = t.data.find(item=>item.telefone*1 === telefone);                
                if (defaultPhone){                    
                    onChange(`T${defaultPhone.id_telefone}`);
                }
            }

            const e = await apiService.get(`${id_carteira}/cliente/${id_cliente}/email`);
            if (e.success){
                setEmail(e.data);
            }
            setData([
                {
                    label:"Telefone",
                    items: t.data.map(m=>({...m,id:`T${m.id_telefone}`}))
                },
                {
                    label:"Email",
                    items: e.data.map(m=>({...m,id:`E${m.id_email}`}))
                }
            ])
        }
        buscaDados();
    },[]);
    
    const telTemplate = (option) => {
        const so = ConstTel.STATUS.find(op => op.id === option.status);
        return (
            <div className="flex align-items-center">                
                <div>{option.telefone_formatado||option.email}</div>
                &nbsp;
                <Tag severity={so.severity}>{so.icon} {so.label}</Tag>
            </div>
        );
    };

    const handlePhoneChange = (e) => {
        onChange(e.value); // Atualiza o telefone selecionado no estado interno
        if (props.onChange) {
            props.onChange(e); // Passa a mudança para o Controller do React Hook Form
        }
    };

    return (
        <>
            <Dropdown 
                {...props}
                ref={ref}
                options={data}
                optionGroupLabel="label"                
                optionGroupChildren="items"
                itemTemplate={telTemplate}
                value={value}
                onChange={handlePhoneChange}                
                optionValue="id" 
                placeholder="Selecione um contato" />
        </>
    )
});

export default SelectTelefoneEmail;