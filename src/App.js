import "./locale/pt-br";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from 'react';
// import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './components/ui/ErrorPage.css';
import './components/ui/MessagePage.css';
// import TelaCobranca from "./tela-cobranca/TelaCobranca";
import Page404 from "./components/Page404";
import ApiService from "./api/ApiService";
import ProgressLoading from "./components/ProgressLoading";
// import TestPage from "./components/TestPage";
import MainMenu from "./admin/menu/MainMenu";
import { ErrorProvider } from "./context/ErrorContext";
import { CacheProvider } from "./context/CacheContext";
import { MessageProvider, useMessage } from "./context/MessageContext";
import { IntegracaoProvider } from "./context/IntegracaoContext";
import { Message } from "primereact/message";

function App() {  
    const [tabs, setTabs] = useState([]); 
    const [modulo,setModulo] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState();

    const apiService = new ApiService();
    const navigate = useNavigate();

    useEffect(()=>{
      const buscaRotas = async () => {
        const r = await apiService.get('rotas');
        if (r.success){
          setModulo(r.data);
        }else{
          setError(r?.message||'Erro ao buscar rotas');
        }
        setLoading(false);
      }
      buscaRotas();      
    },[]);
    // useDiscador3C("",{debug:true});

    const loadComponent = (path, component) => {
      return lazy(() => 
        import(`${path}${component}`)
          .catch(err => {
            return { default: () => <div>Erro ao carregar o componente {path}{component}</div> };
          })
      );
    };

    const handleMenuClick = (url, label) => {
      // Verifica se a aba já está aberta
      const tabExists = tabs.find(tab => tab.url === url);
  
      if (!tabExists) {
        // Limita a 5 abas
        if (tabs.length < 5) {
          setTabs([...tabs, { url, label }]);
        } else {
          // Substitui a aba mais antiga se atingir o limite
          setTabs(tabs.slice(1).concat({ url, label }));
        }
      }
  
      // Navega para a aba clicada
      navigate(url);
    };

    return (
        <MessageProvider>
        <ErrorProvider>
          <CacheProvider>
            <IntegracaoProvider>
          <div className="app">
            <main className="content">
            {/* <MainMenu> */}
              {loading
                ?<ProgressLoading/>
                :<Suspense fallback={<ProgressLoading/>}>
                    <Routes>
                      <Route path="/" element={<MainMenu onMenuClick={handleMenuClick} />} />
                      {/* <Route path="/TelaCobranca/:id" element={<TelaCobranca/>} /> */}
                      {/* <Route path="/teste" element={<TestPage/>} /> */}
                      {modulo && modulo.map(e=>{
                        try{                      
                          const Component = loadComponent(e.path,e.componente);
                          return Component && (<Route key={e.url} path={e.url} element={<Component modulo={e} />} />);
                        }catch(err){

                        }
                      })}
                      <Route path="*" element={<Page404/>} />
                    </Routes>                
                </Suspense>
              }
              {error && <Message text={error} />}
              {/* </MainMenu> */}
            </main>          
          </div>
          </IntegracaoProvider>
          </CacheProvider>
        </ErrorProvider>
        </MessageProvider>
    );
}

export default App;