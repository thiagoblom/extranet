import React, { createContext, useContext, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { FaTimesCircle } from 'react-icons/fa';

// Criando o contexto de erro
const ErrorContext = createContext();

// Hook para acessar o contexto de erro
export const useError = () => {
  return useContext(ErrorContext);
};

// Provedor do contexto de erro e componente de exibição de erro
export const ErrorProvider = ({ children }) => {
  const [titleMessage, setTitleMessage] = useState('Erro no sistema');
  const [errorMessage, setErrorMessage] = useState(null);
  const [onCloseUser, SetOnCloseUser] = useState(null);

  const showError = (message,title=null,onClose=null) => {
    setErrorMessage(message||'Erro');    
    setTitleMessage(title);
    SetOnCloseUser(()=>onClose);
  };

  const hideError = () => {
    setErrorMessage(null);
    setTitleMessage(null);
    if (onCloseUser){
      onCloseUser();
    }
    SetOnCloseUser(null);
  };

  return (
    <ErrorContext.Provider value={{ errorMessage, showError, hideError }}>
      {children}

      {errorMessage && (
        <Dialog
          visible={!!errorMessage}
          onHide={hideError}
          closable={false}
          style={{ width: '350px', borderRadius: '10px' }}
          className='error-dialog'
        >
          <div className="error-box">
            <div className={`error-icon error-title`}>
              <FaTimesCircle size={80} />
            </div>
            <h2 className="error-title">{titleMessage||'Erro no sistema'}</h2>
            <p className="error-text" dangerouslySetInnerHTML={{__html:errorMessage.replace(/\n/g,'<br>')}}></p>
            <button className="error-btn" onClick={()=>hideError()}>
              Ok
            </button>
          </div>
        </Dialog>
      )}
    </ErrorContext.Provider>
  );
};