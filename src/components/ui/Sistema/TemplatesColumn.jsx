import { Checkbox } from "primereact/checkbox";
import { PrimUltNome, ValorBR } from "../../../functions/Format";
import { ymd2dmy } from "../../../functions/FuncDate"
import { InputSwitch } from "primereact/inputswitch";

export const TemplateData = (row,col) => {
    let val = deepGet(row, col.field);    
    if (Array.isArray(val)) {
        val = val[val.length - 1];
    }
    return val ? ymd2dmy(val) : '';
}

export const TemplateDataMin = (row,col) => {
    let val = deepGet(row, col.field);    
    if (Array.isArray(val)) {
        val = val[val.length - 1];
    }
    return val ? <span title={ymd2dmy(val)}>{ymd2dmy(val,true)}</span> : '';
}

export const TemplateCheckBox = (row,col) => {
    let val = deepGet(row, col.field);
    return <Checkbox checked={val} readOnly />
}

export const TemplateSwitch = (row,col) => {
    let val = deepGet(row, col.field);
    return <InputSwitch checked={val} readOnly />
}

export const TemplatePriUltNome = (row,col) => {
    let val = deepGet(row, col.field);    
    if (Array.isArray(val)) {
        val = val[val.length - 1];
    }
    return val ? PrimUltNome(val) : '';
}

export const TemplateValor = (row,col) => {
    let val = deepGet(row, col.field);    
    if (Array.isArray(val)) {
        val = val[val.length - 1];
    }
    return ValorBR(val);
}

export const TemplateNumero = (row,col) => {
    let val = deepGet(row, col.field);    
    if (Array.isArray(val)) {
        val = val[val.length - 1];
    }
    return ValorBR(val,false);
}

const deepGet = (obj, path) => {
  return path.split('.').reduce((acc, key) => {
    if (Array.isArray(acc)) {
      return acc.map(item => item?.[key]).filter(Boolean);
    }
    return acc?.[key];
  }, obj);
};