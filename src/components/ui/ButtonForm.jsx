import { Button } from "primereact/button";
import {FaEdit, FaPlus} from "react-icons/fa";

const ButtonForm = ({editTitle='Editar',insertTitle='Cadastrar',editClass='primary',insertClass='success',formView,editIcon,insertIcon,style, onClick}) => {

    return (
        <>
          <Button 
            style={style}
            size="small"
            icon={formView===2?<FaEdit/>:<FaPlus/>} 
            label={formView===2?editTitle:insertTitle} 
            severity={formView===2?editClass:insertClass} 
            type="submit"            
            {...(onClick && {onClick:onClick})}
          />
        </>
      )
}

export default ButtonForm;
