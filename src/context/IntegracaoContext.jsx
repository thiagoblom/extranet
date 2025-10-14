import { createContext, useContext, useState, useRef } from "react";
import ApiService from "../api/ApiService";
import GetConfig from "../functions/GetConfig";

const IntegracaoContext = createContext();

export const IntegracaoProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const extraRef = useRef({}); // Mantém os dados persistentes sem re-renderizações

  // Função para atualizar o extra de forma segura
  const updateExtra = (newExtra) => {
    if (newExtra) {
      extraRef.current = { ...extraRef.current, ...newExtra };
    }
  };

  // Criamos um único serviço para lidar com a integração
  const IntegracaoService = (id_carteira) => {
    const apiService = new ApiService();
    const urlIntegracao = GetConfig(id_carteira, "integracao.url")||'http://172.20.10.79/api/integracao/INTERNO';

    // console.log("Extra Atual:", extraRef.current); // Debug para garantir persistência

    const IntegracaoCalcular = async (data) => {
      setLoading(true);
      const r = await apiService.post(`${urlIntegracao}/calcular`, data);

      if (r.success) {
        updateExtra(r.data?.extra);
      }

      setLoading(false);
      return r;
    };

    const IntegracaoAcordo = async (data) => {
      setLoading(true);
      const r = await apiService.post(`${urlIntegracao}/acordos`, {
        ...data,
        extra:extraRef.current, // Garante persistência do extra
      });

      if (r.success) {
        updateExtra(r.data?.extra);
      }

      setLoading(false);
      return r;
    };

    const IntegracaoSimular = async (data) => {
      setLoading(true);
      const r = await apiService.post(`${urlIntegracao}/simular`, {
        ...data,
        extra:extraRef.current, // Garante persistência do extra
      });

      if (r.success) {
        updateExtra(r.data?.extra);
      }

      setLoading(false);
      return r;
    };

    const IntegracaoConfirmar = async (data) => {
      setLoading(true);
      const r = await apiService.post(`${urlIntegracao}/confirmar`, {
        ...data,
        extra:extraRef.current, // Garante persistência do extra
      });

      if (r.success) {
        updateExtra(r.data?.extra);
      }

      setLoading(false);
      return r;
    };

    const IntegracaoBoleto = async (data) => {
      setLoading(true);
      const r = await apiService.post(`${urlIntegracao}/boleto`, {
        ...data,
        extra:extraRef.current, // Garante persistência do extra
      });

      if (r.success) {
        updateExtra(r.data?.extra);
      }

      setLoading(false);
      return r;
    }

    return {
      IntegracaoCalcular,
      IntegracaoAcordo,
      IntegracaoSimular,
      IntegracaoBoleto,
      IntegracaoConfirmar,
      loading,
    };
  };

  return (
    <IntegracaoContext.Provider value={{ IntegracaoService }}>
      {children}
    </IntegracaoContext.Provider>
  );
};

// Hook personalizado para acessar o contexto
export const useIntegracao = () => {
  return useContext(IntegracaoContext);
};
