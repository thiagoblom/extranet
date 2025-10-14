import { useState } from "react";
import { Slider } from "primereact/slider";
import { InputText } from "primereact/inputtext";

const SliderRange = ({ min = 0, max = 10000, value, onChange, ...props }) => {  
  const [range, setRange] = useState(value);

  const handleSliderChange = (e) => {
    setRange(e.value);
    onChange?.(e.value);
  };

  const handleInputChange = (index, newValue) => {
    const updatedRange = [...range];
    updatedRange[index] = Number(newValue) || 0;
    
    if (index === 0 && updatedRange[0] > updatedRange[1]) updatedRange[0] = updatedRange[1];
    if (index === 1 && updatedRange[1] < updatedRange[0]) updatedRange[1] = updatedRange[0];

    setRange(updatedRange);
    onChange?.(updatedRange);
  };

  return (
    <div className="block w-full">
      <div className="items-center w-full gap-2">
        <InputText
          {...props}
          type="number"
          value={range[0]}
          onChange={(e) => handleInputChange(0, e.target.value)}
          min={min}
          max={max}
          style={{width:"70px",padding:"3px"}}
        />
        <InputText
          {...props}
          type="number"
          value={range[1]}
          onChange={(e) => handleInputChange(1, e.target.value)}
          min={min}
          max={max}
          style={{width:"70px",padding:"3px"}}
        />
      </div>
      <Slider {...props} className="w-full mt-2" value={range} onChange={handleSliderChange} range min={min} max={max} />
    </div>
  );
};

export default SliderRange;
