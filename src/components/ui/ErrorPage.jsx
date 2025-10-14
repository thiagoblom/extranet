import { Dialog } from 'primereact/dialog';
import { FaTimesCircle, FaCheckCircle } from 'react-icons/fa'; // Adicionando ícones de erro e sucesso
import { useState } from 'react';
import './ErrorPage.css'; // Vamos estilizar aqui

const ErrorPage = ({ type = 'error', title, text }) => {
  const [visible, setVisible] = useState(true);

  // Definindo as cores e o ícone dependendo do tipo de mensagem
  const icon = type === 'success' ? <FaCheckCircle size={80} /> : <FaTimesCircle size={80} />;
  const titleStyle = type === 'success' ? 'success-title' : 'error-title';
  const buttonStyle = type === 'success' ? 'success-btn' : 'error-btn';

  return (
    <>
      {text && (
        <Dialog
          visible={visible}
          closable={false}
          onHide={() => setVisible(false)}
          style={{ width: '350px', borderRadius: '10px' }}
          className="error-dialog"
        >
          <div className="error-box">
            <div className={`error-icon ${titleStyle}`}>
              {icon}
            </div>
            <h2 className={titleStyle}>{title}</h2>
            <p className="error-text">{text}</p>
            <button className={buttonStyle} onClick={() => setVisible(false)}>
              Ok
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
};

export default ErrorPage;
