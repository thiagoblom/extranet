import { forwardRef, useEffect, useState } from "react";
import ApiService from "../../api/ApiService";
import { Dropdown } from "primereact/dropdown";
import { Badge } from "primereact/badge";
import { ConstCarteira } from "../../config/Constants";
import MultiSelectBR from "./MultiSelectBR";

const SelectCarteira = forwardRef(({ carteira, status, id_carteiras, group, multiple, ...rest }, ref) => {
    const [cart, setCart] = useState(carteira);

    const apiService = new ApiService();
    const dadosUsu = JSON.parse(localStorage.getItem('dados_usuario')) || {};

    const grouped = (data) => {
        return ConstCarteira.STATUS.map(status=>{
            if (data){
                const items = data.filter(c=>c.status === status.id);
                return items.length>0?{label:status.label,status,items}:null;
            }
        }).filter(Boolean);
    }

    useEffect(()=>{
        let isMounted = true;

        const load = async () => {
            if (carteira){
                if (isMounted){
                    setCart(group ? grouped(carteira) : carteira);
                }
                return;
            }

            let st;
            if (status){
                st = status;
            }else if (dadosUsu.id_perfil == 1){
                st = ['A','I','H'];
            }else if(dadosUsu.staff){
                st = ['A','H'];
            }else{
                st = ['A'];
            }
            const r = await apiService.get('carteira',{status:st});
            if (r.success && isMounted){
                let d = r.data;
                if (id_carteiras){
                    d = d.filter(f=>id_carteiras.indexOf(f.id_carteira) > -1);
                }
                setCart(group ? grouped(d) : d);
            }
        };

        load();

        return () => {
            isMounted = false;
        };
    },[carteira, group, status, id_carteiras]);

    const templateCarteira = (row) => {
        const st = ConstCarteira.STATUS.find(f=>f.id == row.status);
        if ((dadosUsu.id_perfil === 1) && (group !== true)){
            return <span key={row.id_carteira}>{row.descricao} <Badge severity={st.severity} value={st.label}/></span>
        }else{
            return row.descricao;
        }
    }

    const optionGroupTemplate = (option) => {
        return (
            <div className="p-2 font-bold text-primary">
                {option.label}
            </div>
            );
    };

    const commonProps = {
        ...rest,
        options: cart,
        optionValue: "id_carteira",
        optionLabel: "descricao",
        itemTemplate: templateCarteira,
        panelClassName: 'full-height-dropdown',
        className: "w-full",
        ...(group && { optionGroupChildren: "items", optionGroupLabel: "label", optionGroupTemplate: optionGroupTemplate })
    };

    if (multiple == true){
        return <MultiSelectBR
                    ref={ref}
                    {...commonProps}
                />
    }else{
        return <Dropdown
                ref={ref}
                {...commonProps}
            />
    }

});

export default SelectCarteira;