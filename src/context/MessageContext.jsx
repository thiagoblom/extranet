import React, { createContext, useContext, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimesCircle } from 'react-icons/fa';

// Criando o contexto de erro
const MessageContext = createContext();

// Hook para acessar o contexto de erro
export const useMessage = () => {
  return useContext(MessageContext);
};

// Provedor do contexto de erro e componente de exibição de erro
export const MessageProvider = ({ children }) => {
  const [titleMessage, setTitleMessage] = useState();
  const [msg, setMsg] = useState(null);
  const [type,setType] = useState(null);
  const [icon,setIcon] = useState(null);
  const [closeUser,setCloseUser] = useState(null);

  const iconList = [
    
    {type:'success',char:<FaCheckCircle size={50} />},
    {type:'info',char:<FaInfoCircle  size={50} />},
    {type:'error',char:<FaTimesCircle size={50} />},
    {type:'alert',char:<FaExclamationCircle size={50} />}
  ]

  const message = (title,message=null,type='info',onClose=null) => {    
    try{
      setTitleMessage(title||'Erro no sistema');
      setMsg(message?.replace(/\n/g,'<br>'));
      setType(type);
      const li = iconList.find(v=>v.type==type);
      setIcon(li.char||'-');
      setCloseUser(()=>onClose);
    }catch{
      console.log(message);
      return false;
    }    
  };

  const hideMsg = () => {
    setMsg(null);
    setTitleMessage(null);
    setType(null);
    setIcon(null);
    if (closeUser){
      closeUser();
    }
    setCloseUser(null);
  };

  return (
    <MessageContext.Provider value={{ msg, message, hideMsg }}>
      {children}

      {titleMessage && (
        <Dialog
          visible={!!titleMessage}
          onHide={hideMsg}
          closable={false}
          header={null}
          style={{ width: '350px', borderRadius: '10px' }}>
          <div className="dialog-box">
            <div className={`dialog-icon ${type}-title`}>{icon}</div>
            <div className={`dialog-title ${type}-title`}>{titleMessage}</div>
            <p className="dialog-text" dangerouslySetInnerHTML={{__html:msg}} ></p>
            <button className={`dialog-btn ${type}-btn`} onClick={hideMsg}>Ok</button>
          </div>
        </Dialog>
      )}
    </MessageContext.Provider>
  );
};