import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import './MainMenu.css';
import ApiService from '../../api/ApiService';
import ProgressLoading from '../../components/ProgressLoading';
import { TabMenu } from 'primereact/tabmenu';
import DynamicIcons from '../../components/ui/DynamicIcons';
import UseAbrirCliente from '../../functions/UseAbrirCliente';
import { FaBars, FaExternalLinkAlt, FaPhone, FaPhoneSlash, FaSearch, FaSignOutAlt, FaTimesCircle } from 'react-icons/fa';
import { Button } from 'primereact/button';
import { TieredMenu } from 'primereact/tieredmenu';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { MdPersonSearch } from 'react-icons/md';
import { Dialog } from 'primereact/dialog';
import { PanelMenu } from 'primereact/panelmenu';

const MainMenu = ({ children }) => {
  const navigate = useNavigate();

  const [tabs, setTabs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const apiService = new ApiService();
  const [usuario,setUsuario] = useState(null);
  const [items,setItems] = useState(null);
  const [loading,setLoading] = useState(true);
  const [pin,setPin] = useState(true);
  const [integracao,setIntegracao] = useState(false);
  const integracaoRef = useRef(integracao);
  const [version,setVersion] = useState(null);
  const [newCliente,setNewCliente] = useState();
  const [searchText,setSearchText] = useState();
  const [searchVisible, setSearchVisible] = useState(false);

  const menuModel = useMemo(() => items, [items]);

  // let integracao = true;
  let timerIntegracao = null;

  const {AbrirCliente} = UseAbrirCliente();

  useEffect(()=>{
    if (newCliente){
      AbrirCliente(
        newCliente.id_carteira,
        newCliente.id_cliente,
        newCliente.telefone,
        newCliente.sentido,
        newCliente.campanha,
        newCliente.mailing,
        newCliente.id_ligacao,
        newCliente.discador
      );
    }    
  },[newCliente]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchVisible(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setPin(!pin);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  const fetchData = async () => {
    const r = await apiService.get('notificacoes/proxima_ligacao',null,false);
    if (r.success) {
      if ((r?.data?.id_carteira > 0) && (r?.data?.id_cliente > 0)){
        return r.data;
      }
    }
    return false;
  };

  const loop = async () => {    
    if (integracaoRef.current){      
      const r = await fetchData();      
      if (r){
        setNewCliente({
          id_carteira:r.id_carteira,
          id_cliente:r.id_cliente,
          telefone:r.telefone,
          sentido:r.campanha==='RECEPTIVO'?'RECEPTIVO':'ATIVO',
          campanha:r.campanha,
          mailing:r.mailing,
          id_ligacao:r?.id_ligacao,
          discador:r?.discador
        });
      }

      timerIntegracao = setTimeout(loop ,3000);
    }
    return true;
  }

  useEffect(() => {
    integracaoRef.current = integracao;
    if (integracao){
      loop();
    }

    return () => {
      clearTimeout(timerIntegracao);
    }
  }, [integracao]);

  const getMenu = async() => {
    const r = await apiService.get("/menu/itens",{status:true,id_usuario:localStorage.getItem('id_usuario')});
    if (r.status_code === 200){
      setItems(transformDataToPanelMenuItems(r.data));
    }
    const resp = await fetch(`/version.conf?cache_buster=${new Date().getTime()}`);
    if (resp.ok){
      setVersion(await resp.text());
    }
    setLoading(false);
  }

  useEffect(()=>{    
    getMenu();
    const usu = JSON.parse(localStorage.getItem('dados_usuario'));
    setUsuario(usu);    
  },[]);

  const addTab = (modulo) => {    
    setTabs((prevTabs) => {
      const tabExists = prevTabs.findIndex(tab => tab.url === modulo.url) !== -1;
  
      if (!tabExists) {
        if (prevTabs.length < 5) {
          const newTabs = [...prevTabs, { label: modulo.descricao, url: modulo.url, icon: modulo?.icon }];
          setActiveIndex(newTabs.length - 1);
          return newTabs;
        } else {
          alert('Você pode abrir até 5 abas!');
          return prevTabs;
        }
      } else {
        const existingIndex = prevTabs.findIndex(tab => tab.label === modulo.descricao);
        setActiveIndex(existingIndex);
        return prevTabs;
      }
    });
  };

  const removeTab = (index) => {
    setTabs((prevTabs) => {
      const updatedTabs = prevTabs.filter((_, i) => i !== index);  
      const newActiveIndex = index === activeIndex
        ? Math.max(0, activeIndex - 1)
        : activeIndex > updatedTabs.length - 1
        ? updatedTabs.length - 1
        : activeIndex;
  
      setActiveIndex(newActiveIndex);  
      return updatedTabs;
    });
  };

  const transformDataToPanelMenuItems = (data) => {    
    return data
        .map(area => {
            const modulosComGrupo = area.modulo.filter(modulo => modulo.grupo);
            const modulosSemGrupo = area.modulo.filter(modulo => !modulo.grupo);

            // Cria as entradas com grupos definidos
            const itemsComGrupos = modulosComGrupo.reduce((grupos, modulo) => {
                if (!grupos[modulo.grupo]) {
                    grupos[modulo.grupo] = {
                        label: modulo.grupo,
                        items: []
                    };
                }
                const iconComponent = modulo?.icon ? DynamicIcons(modulo.icon) : null;
                grupos[modulo.grupo].items.push({
                    id: modulo.id_modulo,
                    label: modulo.descricao,
                    icon: iconComponent,
                    areaLabel: area.nome,
                    grupoLabel: modulo.grupo,
                    rightIcon: modulo.abre_externo ? <FaExternalLinkAlt /> : null,
                    template: itemRenderer,
                    command: () => {
                      if (modulo.abre_externo){
                        window.open(modulo.url,'_blank');
                      }else{
                        addTab(modulo);
                      }
                    }
                });
                return grupos;
            }, {});

            // Converte o objeto de grupos em um array
            const items = [
                ...Object.values(itemsComGrupos),
                ...modulosSemGrupo.map(modulo => {
                    const iconComponent = modulo?.icon ? DynamicIcons(modulo.icon) : null;

                    return {
                    id: modulo.id_modulo,
                    label: modulo.descricao,
                    icon: iconComponent,
                    areaLabel: area.nome,
                    grupoLabel: modulo.grupo,
                    template: itemRenderer,
                    command: () => {                        
                        addTab(modulo);
                    }
                }})
            ];
            // Adiciona o item ao menu apenas se houver itens
            if (items.length > 0) {
                const iconComponent = area?.icon ? DynamicIcons(area.icon) : null;
                return {
                    label: area.nome,
                    icon: iconComponent,
                    // expanded: true,
                    template: itemRenderer,
                    items
                };
            }
            return null;
        })
        .filter(area => area !== null);
  };

  const renderTabHeader = (tab, index) => {    
    return (
      <span className="tab-header" onMouseUp={(e)=>{
        if (e.button === 1){
          e.stopPropagation();
          removeTab(index);
        }
      }}>         
        {tab?.icon && DynamicIcons(tab.icon)}        
        &nbsp;{tab.label}
          <div style={{width:"30px",display:"flex"}}>
            <FaTimesCircle className="ml-2 icon-close" onClick={(e) => {
              e.stopPropagation();
              removeTab(index);}} />
          </div>
      </span>
    );
  };

  const tabMenuItems = tabs.map((tab, index) => ({
    label: renderTabHeader(tab, index),
    command: () => setActiveIndex(index),
  }));

  const start = (
    <div className='flex justify-content-start align-content-center' aria-hidden={true}>
      <img 
        className='mr-2 align-content-center' 
        src="/assets/images/BL.png" 
        style={{width:"55px",height:"55px",background:'white',borderRadius:"10px"}} 
      />
      <Button
        className='btn-pin'          
        text
        tooltip='Mostrar/Ocultar menu'
        tooltipOptions={{position:"bottom"}}
        onClick={()=>setPin(!pin)}
        icon={<FaBars/>}
      />      
      <Button
        tooltip='Pesquisar módulos (Ctrl+K)'
        tooltipOptions={{position:"bottom"}}
        text
        icon={<FaSearch size={20} />}
        className="btn-search"        
        onClick={() => setSearchVisible(true)}
      />
      <TabMenu
        aria-disabled={true}
        className='tab-menu'
        activeIndex={activeIndex}
        onTabChange={(e) => setActiveIndex(e.index)}
        model={tabMenuItems}
      />
    </div>
  );

  const buscarItemPorId = (menus, id) => {
    for (const menu of menus) {
      // Verifica se o item atual tem o id desejado
      if (menu.id === id) {
        return menu;
      }
  
      // Se o item atual tiver subitens, busca recursivamente neles
      if (menu.items && menu.items.length > 0) {
        const resultado = buscarItemPorId(menu.items, id);
        if (resultado) {
          return resultado;
        }
      }
    }
  
    // Se não encontrar, retorna null
    return null;
  };

  const end = (
    <div className="flex flex-wrap">
      {/* <Button
        tooltip='Busca de cliente'
        tooltipOptions={{position:"bottom"}}
        text
        title="Busca de cliente"
        icon={<MdPersonSearch size={30} />}         
        type="button"
        className="mr-2 btn-tiny"
        style={{color:'white', height: "45px", width: "45px", padding:"0px"}}
        onClick={() => buscarItemPorId(items,15).command()}
      /> */}
      <div className='mr-2 text-right'>
        <span>Olá, <b>{usuario?.nome}</b></span>
        <br/>
        <span style={{fontSize:"12px"}}>v{version}</span>
      </div>
      {/* <Button
        tooltip={`Integração Discador (${integracao?'Ativo':'Inativo'})`}
        tooltipOptions={{position:"bottom"}}
        title={`Integração Discador (${integracao?'Ativo':'Inativo'})`}  
        icon={integracao?<FaPhone/>:<FaPhoneSlash />} 
        className="mr-2"
        severity='info'       
        onClick={() => setIntegracao(!integracao)}
      />       */}
      <Button
        tooltip={`Sair do sistema`}
        tooltipOptions={{position:"bottom"}}
        severity='danger'
        onClick={() => navigate('/logout')}
        icon={<FaSignOutAlt/>}
      />
    </div>
  );

  const itemRenderer = (item, options) => (  
    <a style={{marginLeft:"12px"}} className="flex align-items-center py-2 cursor-pointer" onClick={options.onClick}>
      {item.icon}   {/* já é um componente React */}
      <span className={`mx-2 ${item.items && 'font-semibold'}`}>{item.label}</span>
      {item.rightIcon}
    </a>
  );

  const normalize = (str) => str?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() || "";

  const searchDialog = () => {
    const filteredItems = items?.flatMap(area =>
      area.items.flatMap(modulo => {
        if (modulo.items) {
          // módulo com grupo
          return modulo.items
            .filter(submodulo =>
              normalize(submodulo?.label).includes(normalize(searchText)) ||
              normalize(modulo?.label || "").includes(normalize(searchText)) ||   // grupo
              normalize(area?.label || "").includes(normalize(searchText))         // área
            )
            .map(submodulo => ({
              ...submodulo,
              areaLabel: area.label,   // 👈 aqui sim é area.label
              grupoLabel: modulo.label
            }));
        } else {
          // módulo sem grupo
          if (
            normalize(modulo?.label).includes(normalize(searchText)) ||
            normalize(area?.label || "").includes(normalize(searchText))
          ) {
            return [{
              ...modulo,
              areaLabel: area.label,
              grupoLabel: null
            }];
          }
        }
        return [];
      })
    ) || [];

    const highlightText = (text, query) => {
      if (!query) return text;
      const regex = new RegExp(`(${normalize(query)})`, "gi");

      // usamos normalize nos dois lados para remover acento
      const normalized = normalize(text);
      const parts = normalized.split(regex);

      let lastIndex = 0;
      let i = 0;
      const nodes = [];

      parts.forEach((part, index) => {
        if (part.toLowerCase() === normalize(query)) {
          // Pega a substring original (com acento)
          const match = text.substr(lastIndex, part.length);
          nodes.push(<mark key={i++}>{match}</mark>);
          lastIndex += part.length;
        } else {
          // Pega a substring original também
          const match = text.substr(lastIndex, part.length);
          nodes.push(<span key={i++}>{match}</span>);
          lastIndex += part.length;
        }
      });

      return nodes;
    };

    return (
      <Dialog 
        header="Pesquisar módulos"
        visible={searchVisible}
        style={{ width: '40vw' , height: "60vh" }}        
        contentStyle={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        modal
        onHide={() => setSearchVisible(false)}
      >
        <div className="flex align-items-center w-full p-2">
          <IconField iconPosition="left" className='div-search w-full'>
            <InputIcon className="pi pi-search" />
            <InputText
              className='w-full'
              onChange={(e) => setSearchText(e.target.value)}            
              value={searchText || ""}
              placeholder='Digite o nome do módulo...'
              autoFocus
            />
          </IconField>
        </div>
        <div className="search-results flex-auto overflow-auto">
          {searchText && filteredItems.length > 0 ? (                        
            filteredItems.map((modulo, index) => (
              <div
                key={index}
                className="search-result-item flex align-items-center p-3 cursor-pointer transition-colors"
                onClick={() => {
                  modulo.command();
                  setSearchVisible(false);
                  setSearchText("");
                }}
              >
                <div className="mr-2">{modulo?.icon}</div>
                <div className="flex flex-column">
                  <span className="font-semibold">
                    {highlightText(modulo.label, searchText)}
                  </span>
                  <small className="text-color-secondary">
                    {highlightText(
                        [modulo.areaLabel, modulo.grupoLabel].filter(Boolean).join(" › "),
                        searchText
                      )}
                  </small>
                </div>
              </div>
            ))) : (
            searchText && <p className="p-3 text-center text-sm text-500">Nenhum resultado encontrado</p>
          )}
        </div>

      </Dialog>
    );
  };


  const search = () => {
    const filteredItems = items
      ?.flatMap(area =>
        area.items.flatMap(modulo => {
          if (modulo.items) {
            return modulo.items.filter(
              submodulo =>
                submodulo?.label?.toLowerCase().includes(searchText?.toLowerCase())
            );
          } else if (modulo?.label?.toLowerCase().includes(searchText?.toLowerCase())) {
            return [modulo];
          }
          return [];
        })
      )
      || [];
  
    return (
      <div>
        <div className="flex align-items-center w-full p-2">
          <IconField iconPosition="left" className='div-search'>
              <InputIcon className="pi pi-search"> </InputIcon>
              <InputText
                className='input-search'
                onChange={(e) => setSearchText(e.target.value)}            
                style={{ height: "30px" }}
                size="small"
                placeholder='Pesquisar'
              />          
          </IconField>
        </div>
        {searchText && filteredItems.length > 0 && (
          <div className="search-results">
            {filteredItems.map((modulo, index) => (
              <div
                key={index}
                className="search-result-item"
                onClick={() => modulo.command()}
              >
                {modulo.icon}&nbsp;{modulo.label}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="main-menu-container">
      {loading
      ?<ProgressLoading/>
      :
      items && <>
        <Menubar start={start} end={end} className='menu-bar'/>
        <div className="main-content">          
          <div className={`menu-container ${pin ? 'expanded' : 'collapsed'}`}>
            {/* {search()} */}                    
            <TieredMenu model={menuModel} multiple className="main-menu"/>
            {/* <PanelMenu model={menuModel} multiple /> */}
          </div>
          <div className="content-panel">
            {
              tabs.map((tab, index) => (
                <iframe
                  key={index}
                  src={tab.url}
                  width="100%"
                  title={tab.label}
                  style={{ display: index === activeIndex ? 'block' : 'none' , border:"0px", height:"calc(100vh - 60px )" }}
                />
              ))
            }
          </div>
        </div>
      </>}    
      {searchDialog()}  
    </div>    
  );
};

export default MainMenu;