import React, { useState } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { useEffect } from 'react';
import { forwardRef } from 'react';

import { FaEquals, FaLessThan, FaGreaterThan, FaNotEqual } from 'react-icons/fa';
import { FaArrowsLeftRight, FaFilterCircleXmark } from "react-icons/fa6";

const NumericFilterExt = forwardRef((field,ref) => {
  const [filterType, setFilterType] = useState('nda');
  const [firstValue, setFirstValue] = useState(0);
  const [secondValue, setSecondValue] = useState(0);
  const [dropValue,setDropValue] = useState(0);

  const filterOptions = [
    { label: 'Sem filtro', value: 'nda', icon: <FaFilterCircleXmark /> },
    { label: 'Maior que', value: '>', icon: <FaGreaterThan /> },
    { label: 'Menor que', value: '<', icon: <FaLessThan /> },
    { label: 'Igual à', value: '=', icon: <FaEquals/> },
    { label: 'Diferente de', value: '!=', icon: <FaNotEqual/> },
    { label: 'Entre', value: 'between', icon: <FaArrowsLeftRight /> },
  ];

  const nome = field?.name||'test';

  useEffect(() => {
    if (field.value) {
      const [type, ...rest] = field.value.split(' ');
      setFilterType(type);

      if (type === 'between') {
        const [first, , second] = rest;
        setFirstValue(parseInt(first));
        setSecondValue(parseInt(second));
      } else if (rest.length) {
        setFirstValue(parseInt(rest[0]));
      }
    }
  }, [field.value]);
  
  useEffect(()=>{    
    let formattedValue = '';

    if (filterType === 'nda'){
        formattedValue = null;
    }else if (filterType === 'between') {
      if (firstValue !== null && secondValue !== null) {
        formattedValue = `between ${firstValue} and ${secondValue}`;
      }
    } else if (firstValue !== null) {        
      formattedValue = `${filterType} ${firstValue}`;
    }
    
    field.onChange({value:formattedValue});
  },[filterType,firstValue,secondValue]);
  
  const templateTipo = (option) => {
      return (<div style={{ display: 'flex', alignItems: 'center' }}>
                  {option.icon}
                  <span style={{ marginLeft: '8px' }}>{option.label}</span>
              </div>);
  }

  return (
    <div className="flex align-items-center justify-content-start">
      <div className='mr-1'>
        <Dropdown
          options={field.options}
          optionLabel={field.optionLabel}
          optionId={field.optionId}
          value={dropValue}
          onChange={(e)=>setDropValue(e.value)}
        />
        <Dropdown
          id={`${nome}_filter`}
          value={filterType}
          options={filterOptions}
          valueTemplate={templateTipo}
          itemTemplate={templateTipo}
          onChange={(e) => setFilterType(e.value)}
          placeholder="Selecione"          
          ref={ref}
          className='.p-dropdown-sm'
        />
      </div>
      {filterType!=='nda'&& (
        <div>
            <InputText
            {...field}
            id={`${nome}_start`}
            type="number"
            min={field.min??0}
            max={field.max??9999999}
            value={firstValue}            
            style={{width:"80px"}}
            onChange={(e) => setFirstValue(e.target.value)}
            ref={ref}
            />
        </div>
      )} 
      {filterType === 'between' && (
        <>

          <span className='ml-1'>Até</span>
          <div className='ml-1'>
            {/* <label htmlFor={`${nome}_end`}>Até:</label> */}
            <InputText
              {...field}
              id={`${nome}_end`}
              type="number"
              min={field.min??0}
              max={field.max??9999999}
              value={secondValue}
              style={{width:"80px"}}
              onChange={(e) => setSecondValue(e.target.value)}
              className='ml-1'
              ref={ref}
            />
          </div>
        </>
      )}
    </div>
  );
});

export default NumericFilterExt;