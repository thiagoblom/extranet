import { Button } from "primereact/button";
import {FaEdit, FaEye, FaThumbsDown, FaThumbsUp, FaTrash} from "react-icons/fa";

const ActionButtons = ({row,edit,view,del,status,toggleStatus,acDelete,statusValue=null,html,size=15}) => {   
  let st;    
  if (statusValue !== null){
    st = statusValue;
  }else{
    st = row[status];
  }

  const stButton = {
    width:"30px",
    height:"24px"
  };

  return (
    <>      
      <div className="flex align-items-center">
        {view && <div className="flex mr-1">
          <Button 
            title="Visualizar" 
            size="small" 
            severity="info" 
            onClick={()=>{view(row)}} 
            style={stButton} 
            className='p-1' 
            icon={<FaEye size={size}/>} />
        </div>}
        {edit && <div className="flex mr-1">
          <Button 
            size="small" 
            severity="warning" 
            onClick={()=>{edit(row)}} 
            style={stButton} 
            className='p-1' 
            icon={<FaEdit size={size}/>} />
        </div>}
        {del && 
          <div className="flex mr-1">
            <Button 
              size="small" 
              severity="danger"
              title="Excluir" 
              disabled={st==true} 
              style={stButton} 
              onClick={()=>{acDelete(row)}} 
              className='p-1' 
              icon={<FaTrash size={size} />} />
          </div>
        }
        {status &&
        (!st
        ?<div className="flex mr-1">
          <Button 
            size="small" 
            severity="success" 
            title="Ativar" 
            disabled={st==true} 
            style={stButton} 
            onClick={()=>{toggleStatus(row,true)}} 
            className='p-1' 
            icon={<FaThumbsUp size={size} />} />
        </div>
        :<div className="flex mr-1">
          <Button 
            size="small" 
            severity="danger" 
            title="Desativar" 
            disabled={st==false} 
            style={stButton} 
            onClick={()=>{toggleStatus(row,false)}} 
            className='p-1' 
            icon={<FaThumbsDown size={size} />} />
        </div>
        )}
        {html||''}
      </div>
    </>
  )
}

export default ActionButtons;
