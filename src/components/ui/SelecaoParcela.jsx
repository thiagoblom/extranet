import { Dropdown } from "primereact/dropdown";
import { useEffect, useState } from "react";
import SliderRange from "./SliderRange";
import MultiSelectBR from "./MultiSelectBR";

const SelecaoParcela = ({onChange,value,props}) => {
    const [tpSelecao,setTpSelecao] = useState();
    const [valor,setValor] = useState([]);
    const parcMax = 60;

    useEffect(()=>{
      if (value){
        if (value.indexOf("-")>0){
          setTpSelecao("Range");
          setValor(value.split("-"));
        }else if (value.indexOf(",")>0){
          setTpSelecao('Seleção');
          setValor(value.split(","));
        }else{          
          setTpSelecao('Seleção');
          setValor([value*1]);
        }
      }
    },[]);

    const handleChangeSelect = (e) => {      
      const v = e.value.sort().join(',');
      setValor(e.value);
      onChange?.({value:v});
    }

    const handleChangeSlider = (e) => {      
      const v = e;
      setValor(e);
      onChange?.({value:`${v[0]}-${v[1]}`});
    }

    const changeTipo = (val) => {
      if (val === 'Range'){
        setValor([1,30])
      }
      setValor([]);
      setTpSelecao(val)
    }

    const generateRange = () => {
      const options = Array.from({ length: parcMax }, (_, i) => ({
        value: i,
        label: (i==0?'À vista':`Entr + ${i}`)
      }));
      return options;
    }

    return <div className='flex'>      
            <div>
                <Dropdown {...props} options={["Range","Seleção"]} onChange={(e)=>changeTipo(e.target.value)} value={tpSelecao} />
            </div>
          <div>
            {tpSelecao == 'Range'
            ?<SliderRange {...props} onChange={handleChangeSlider} value={valor} min={1} max={parcMax}/>
            :<MultiSelectBR {...props}  onChange={handleChangeSelect} value={valor} options={generateRange()} />
            }
        </div>
    </div>
}

export default SelecaoParcela;