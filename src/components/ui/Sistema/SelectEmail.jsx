import { useEffect,useState } from "react";
import ApiService from "../../../api/ApiService";
import { Dropdown } from "primereact/dropdown";
import { Tag } from "primereact/tag";
import { ConstEmail } from "../../../config/Constants";
import { forwardRef } from "react";

const SelectEmail = forwardRef(({ id_carteira, id_cliente, value, onChange, ...props }, ref) => {
    const [data,setData] = useState(null);
    
    const apiService = new ApiService();

    useEffect(()=>{
        const buscaDados = async () => {
            const t = await apiService.get(`${id_carteira}/cliente/${id_cliente}/email`);
            if (t.success){
                setData(t.data);
            }            
        }
        buscaDados();
    },[]);
    
    const telTemplate = (option) => {
        const so = ConstEmail.STATUS.find(op => op.id === option.status);
        return (
            <div className="flex align-items-center">                
                <div>{option.email}</div>
                &nbsp;
                <Tag severity={so.severity}>{so.icon} {so.label}</Tag>
            </div>
        );
    };

    const handleChange = (e) => {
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
                onChange={handleChange}
                optionLabel="email" 
                optionValue="id_email" 
                placeholder="Selecione um email" />
        </>
    )
});

export default SelectEmail;