import { Checkbox } from "primereact/checkbox"
import { Dropdown } from "primereact/dropdown"
import { InputText } from "primereact/inputtext"

export const EditorRowNumber = (op,props={style:{width:"100px"}}) => {
    return <InputText {...props} type='number' value={op.value}  onChange={(e) => op.editorCallback(e.target.value)}/>
}

export const EditorRowText = (op,props=null) => {
    return <div><InputText value={op.value} className="p-inputtext-sm" {...props} onChange={(e) => op.editorCallback(e.target.value)} /></div>
}

export const EditorRowCheckbox = (op) => {
    return <Checkbox checked={op.value} onChange={(e) => op.editorCallback(e.target.checked)} />
}

export const EditorRowDropdown = (op, data, value='id', label='label') => {
    return <Dropdown
              options={data}     
              optionValue={value}
              optionLabel={label}
              value={op.value}
              onChange={(e)=>op.editorCallback(e.target.value)}
            />
}
