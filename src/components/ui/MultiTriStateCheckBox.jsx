import React, { forwardRef, useState } from 'react';
import { MultiSelect } from 'primereact/multiselect';
import { FaEquals, FaEye, FaNotEqual } from 'react-icons/fa';
import { MultiStateCheckbox } from 'primereact/multistatecheckbox';

const MultiTriStateCheckBox = forwardRef(
    ({ options, value, name, onChange, states, optionLabel = 'label', optionValue = 'value', ...props }, ref) => {
        const opcoes = states || [
            { label: 'Incluir', value: 'I', icon: <FaEquals /> },
            { label: 'Não incluir', value: 'E', icon: <FaNotEqual /> },
        ];

        const handleChange = (e, itemValue) => {
            const currentValue = Array.isArray(value) ? value : []; // Garante que `value` seja sempre um array
            const updatedValue = currentValue.filter((item) => item[optionValue] !== itemValue); // Remove duplicados
            if (e.value !== null) {
                // Adiciona apenas se o estado não for nulo
                updatedValue.push({ [optionValue]: itemValue, value: e.value });
            }

            if (onChange) {
                onChange({
                    target: {
                        name: name, // Nome do campo
                        value: updatedValue, // Novo array com os itens atualizados
                    },
                });
            }
        };

        const itemTemplate = (item) => {
            const currentValue = Array.isArray(value) ? value : [];
            const selectedItem = currentValue.find((v) => v[optionValue] === item[optionValue]) || { value: null };

            const style = {
                backgroundColor: selectedItem.value === 'I' ? 'lightgreen' : selectedItem.value === 'E' ? 'lightcoral' : ''
            }

            const iconTemplate = (i) => {                
                return <span style={{color:"white"}}>{i?.option?.icon}</span>;
            }

            const st = {
                color: value==='I'?'green':'red'
            }

            return (
                <div className="p-d-flex p-ai-center">
                    <MultiStateCheckbox                        
                        value={selectedItem.value}
                        optionValue="value"                 
                        options={opcoes}
                        iconTemplate={iconTemplate}
                        onChange={(e) => handleChange(e, item[optionValue])}
                    />
                    <span style={style}>{item[optionLabel]}</span>
                </div>
            );
        };

        const selectedItemTemplate = (item) => {
            if (!item){
                return "Sem Filtro";
            }
            const val = item[optionValue];            
            
            const option = opcoes.find(opt => opt.value === item.value);            
            const chipStyle = {
                backgroundColor: item.value === 'I' ? 'lightgreen' : item.value === 'E' ? 'lightcoral' : 'lightgray',
                color: '#000',
                borderRadius: '16px',
                padding: '4px 8px',
                marginRight: '4px',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.9em',
            };

            return <span key={val} style={chipStyle}>
                {option?.icon} &nbsp; {val}
            </span>;
        };

        const selectedItemsLabel = () => {
            if (!value){
                return 'Sem filtro';
            }
            const count = value?.filter((item) => item.value !== null).length || 0;
            return <div class="p-multiselect-label" data-pc-section="label">
                    {count} selecionado {count > 1 ? 's' : ''}
                    </div>;
        };

        return (
            <MultiSelect
                itemClassName="select-multistate"
                options={options}
                value={value}
                itemTemplate={itemTemplate}
                optionLabel={optionLabel}
                optionValue={optionValue}
                selectedItemTemplate={selectedItemTemplate}                
                selectedItemsLabel={selectedItemsLabel()}
                display="chip"
                {...props}
            />
        );
    }
);

export default MultiTriStateCheckBox;
