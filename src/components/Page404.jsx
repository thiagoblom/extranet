import { Card } from 'primereact/card';
import { Button } from "primereact/button";
import { useLocation, useNavigate } from "react-router-dom";

const Page404 = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };
    return (
        <div className="p-grid p-align-center p-justify-center" style={{ height: '100vh', backgroundColor: '#f5f5f5' }}>
          <div className="p-col-12 p-md-6 p-lg-4">
            <Card title="404 - Página Não Encontrada" style={{ textAlign: 'center' }}>
              <p>A página que você está procurando <strong>{location.pathname}</strong> não existe.</p>
              <Button label="Voltar para Home" icon="pi pi-home" onClick={handleGoHome} className="p-button-raised p-button-rounded" />
            </Card>
          </div>
        </div>
      );
}
export default Page404;