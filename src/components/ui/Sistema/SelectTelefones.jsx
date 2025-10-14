import { useEffect,useState } from "react";
import ApiService from "../../../api/ApiService";
import { Dropdown } from "primereact/dropdown";
import { Tag } from "primereact/tag";
import { ConstTel } from "../../../config/Constants";
import { forwardRef } from "react";

const SelectTelefones = forwardRef(({ id_carteira, id_cliente, telefone, value, onChange, ...props }, ref) => {
    const [data,setData] = useState(null);
    
    const apiService = new ApiService();

    useEffect(()=>{
        const buscaDados = async () => {
            const t = await apiService.get(`${id_carteira}/cliente/${id_cliente}/telefone`);
            if (t.success){
                setData(t.data);
            }
            if (telefone){                
                const defaultPhone = t.data.find(item=>item.telefone*1 === telefone);                
                if (defaultPhone){                    
                    onChange(defaultPhone.id_telefone);
                }
            }
        }
        buscaDados();
    },[]);
    
    const telTemplate = (option) => {
        const so = ConstTel.STATUS.find(op => op.id === option.status);
        return (
            <div className="flex align-items-center">                
                <div>{option.telefone_formatado}</div>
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
                itemTemplate={telTemplate}
                value={value}
                onChange={handlePhoneChange}
                optionLabel="telefone_formatado" 
                optionValue="id_telefone" 
                placeholder="Selecione um telefone" />
        </>
    )
});

export default SelectTelefones;