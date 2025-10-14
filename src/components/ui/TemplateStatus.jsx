import { Tag } from "primereact/tag";

const TemplateStatus = ({value,textOn='Ativo',textOff='Inativo',severityOn='success',severityOff='danger'}) => {    
    if (value) {
        return <Tag severity={severityOn} value={textOn}></Tag>
    }else{
        return <Tag severity={severityOff} value={textOff}></Tag>
    }
}

export default TemplateStatus;