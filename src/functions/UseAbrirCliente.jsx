import { useEffect, useState } from "react";

const UseAbrirCliente = () => {
    const [tabs, setTabs] = useState({});

    const AbrirCliente = (id_carteira, id_cliente, telefone = null, sentido = 'PESQUISA', campanha = null, mailing = null, id_ligacao= null, discador = null) => {
        if (!id_carteira) {
            return;
        }
        if (!id_cliente) {
            return;
        }
        console.log(tabs);
        
        const aba_cart = JSON.parse(localStorage.getItem(`aba_${id_carteira}`)) || {};

        localStorage.setItem(`aba_${id_carteira}`, JSON.stringify({
            ...aba_cart,
            id_cliente: id_cliente,
            telefone,
            sentido,
            campanha,
            mailing,
            id_ligacao,
            discador,
            hora: new Date().toISOString(),
            aberto: false
        }));

        const existingTab = tabs[id_carteira];                
        if (existingTab && !existingTab.closed) {
            existingTab.focus();
        } else {
            const novaAba = NewTab(id_carteira);
            setTabs(prev => ({ ...prev, [id_carteira]: novaAba }));
        }
    };

    const NewTab = (id_carteira) => {
        const aba = window.open(`/TelaCobranca/${id_carteira}`, '_blank');
        return aba;
    };

    return { AbrirCliente };
};

export default UseAbrirCliente;
