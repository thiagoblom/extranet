import { forwardRef, useState } from "react";
import { ColorPicker } from "primereact/colorpicker";
import { InputText } from "primereact/inputtext";

const ColorPickerInput = forwardRef(({ value = "#ff0000", showInput = true, onChange, ...props },ref) => {
  const [color, setColor] = useState(value);

  const handleColorChange = (e) => {
    const newColor = `#${e.value}`;
    setColor(newColor);
    onChange({value:newColor});
  };

  const handleInputChange = (e) => {
    const newColor = e.target.value;
    if (/^#([0-9A-F]{3}){1,2}$/i.test(newColor) || newColor === "") {
      setColor(newColor);
      onChange({value:newColor});
    }
  };

  return (
    <div className="flex items-center">
      <ColorPicker ref={ref} {...props} value={color.replace("#", "")} onChange={handleColorChange} />
      <InputText size="small" visible={showInput} style={{width:"70px",padding:"3px"}} value={color} onChange={handleInputChange} />
    </div>
  );
});

export default ColorPickerInput;
