import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Dialog } from "primereact/dialog";
import { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import LoadingPage from "./LoadingPage";
import ApiService from "../../api/ApiService";
import ButtonForm from "./ButtonForm";
import { FaFilter, FaPlus } from "react-icons/fa";
import { ToggleButton } from "primereact/togglebutton";
import ActionButtons from "./ActionButtons";
import { useError } from "../../context/ErrorContext";
import { MultiSelect } from "primereact/multiselect";
import { FaFilterCircleXmark } from "react-icons/fa6";
import { InputText } from "primereact/inputtext";
import MultiSelectBR from "./MultiSelectBR";

const CadastroTemplate = ({
        data,
        columns,
        form,        
        title,
        datakey,
        header,
        apiURL,
        status,
        statusOn,
        statusOff,
        statusShowAll=false,
        statusToggle=true,
        handleSubmit,
        reset,
        setValue,
        reload,
        defaultValues,
        scrollable=true,
        rowExpansionTemplate,
        
        btnNew=true,
        btnEdit=true,
        btnDelete=false,
        btnView=false,
        colView=true,
        
        pagination,
        DataTableProps,
        stripedRows=true,
        DialogProps={style:{width:"60vw"}},
        rowClassName=null
    }) => {

    const [validProp,setValidProp] = useState('');
    
    useEffect(()=>{
        if (!data){
            setValidProp('Propriedade [data] inválida');
        }
        if (!columns){
            setValidProp('Propriedade [columns] inválida');
        }
        if (!datakey){
            setValidProp('Propriedade [datakey] inválida');
        }
        if (form && !handleSubmit){
            setValidProp('É necessario passar as informações do useForm [handleSubmit, setValue e reload]');
        }
        columns && setColumnOptions(columns.map(col => ({
            label: col.header, 
            value: col.field,
            disabled: col.field?false:true
        })));
    },[]);


    const [formView,setFormView] = useState(0);
    const [titleAction,setTitleAction] = useState('');
    const [loading,setLoading] = useState(true);
    const [showInactive, setShowInactive] = useState(statusShowAll);    
    const [visibleColumns, setVisibleColumns] = useState([]);
    const [columnOptions,setColumnOptions] = useState([]);    
    const [expandedRows,setExpandedRows] = useState(false);    

    useEffect(()=>{
        columns && setVisibleColumns(columns.filter(col => col.visible !== false));
        setLoading(false);
    },[]);

    const apiService = new ApiService();
    const {showError} = useError();

    const btnNewClick = () => {
        reset();    
        setFormView(1);
        setTitleAction('Cadastrar');
    }

    const onSubmit = async (data) => {        
        setLoading(true);
        let r;
        if (formView===2){
            r = await apiService.put(`${apiURL}/${data[datakey]}`,data);
        }else{
            r = await apiService.post(apiURL,data);
        }

        if (r.success){
            if (reload){
                reload();
            }
            setFormView(0);
        }else{            
            showError(r.message||r.data||'Erro ao atualizar/cadastrar informações');
        }
        setLoading(false);
    }

    const filterCombo = (op) => {        
        const d = [...new Set(data.map((m) => {            
            return op.field.includes('.') 
                ? op.field.split('.').reduce((acc, curr) => acc && acc[curr], m) 
                : m[op.field];
        }))];
        return <MultiSelectBR
                    key={`filter-col-${op.field}`} 
                    value={op.value}
                    onChange={(e) => op.filterApplyCallback(e.value)}
                    options={d.filter(f=>f!=null)}
                />;
    }

    const filterText = (op) => {
        return <InputText 
                    key={`filter-col-${op.field}`} 
                    value={op.value} 
                    onChange={(e)=>op.filterApplyCallback(e.value)} />
    }

    const filterCol = (tipo) => {        
        if (tipo == 'select'){
            return {
                filter:true,
                showFilterMatchModes:false,
                showApplyButton:false,
                showFilterMenuOptions:false ,
                showFilterOperator:false,
                filterMatchMode:"in",
                filterElement:tipo=='select'?filterCombo:filterText
            }
        }else{
            return {
                filter:true,
                showFilterMatchModes:false,
                showApplyButton:false,
                showFilterMenuOptions:false ,
                showFilterOperator:false,
                filterMatchMode:"contains",
                filterElement:(options)=>(
                    <InputText 
                        value={options.value||''} 
                        onChange={(e) => options.filterApplyCallback(e.target.value)} 
                        placeholder="Filtrar por nome" 
                    />
                )
            }
        }
        
    }

    const loadField = (row) => {            
        if (defaultValues){            
            Object.keys(defaultValues).forEach(v=>{
                // console.log(`${v} - ${row[v]}`)
                // setValue(v,row[v]!==null?row[v]||'':null);
                setValue(v,row[v]);
            });            
        }else{
            Object.keys(row).forEach((key)=>{
                setValue(key,row[key]);
            });
        }        
    }

    const edit = (row) => {        
        reset();
        loadField(row);        
        setFormView(2);
        setTitleAction(`Editar [Id: ${row[datakey]}]`);
    };

    const view = (row) => {
        reset();
        Object.keys(row).forEach((key)=>{
            setValue(key,row[key]);
        });
        setFormView(3);
        setTitleAction(`Visualizar [Id: ${row[datakey]}]`);
    }
    
    const toggleStatus = async (row,st) => {
        setLoading(true);
        let stFim;
        if (statusOn){
            stFim = st?statusOn:statusOff;
        }else{
            stFim = st;
        }
        const r = await apiService.put(`${apiURL}/${row[datakey]}`,{status:stFim});
        if (r.status_code === 200){
            if (reload){
                reload();
            }
        }else{
            showError(r.data.message||'Erro ao atualizar status');
        }
        setLoading(false);
    }

    const acDelete = async (row) => {        
        setLoading(true);
        const r = await apiService.delete(`${apiURL}/${row[datakey]}`);
        setLoading(false);
        if (r.success){
            if (reload){
                reload();
            }
        }else{
            showError(r.message||'Erro ao excluir registro');
        }
    }

    return (
        <div >
            <>
                {(loading || !data) &&<LoadingPage /> }
                {validProp
                ?validProp
                :<>            
                <Card title={title} style={{height:'100%'}}>
                <div className="flex mb-1 justify-content-between">
                    <div className="flex">
                        {(btnNew) && <Button onClick={btnNewClick} size="small" icon={<FaPlus/>} severity="success" label="&nbsp;Novo" />}
                    </div>
                    {header && <div className="flex">{header}</div>}                    
                    <div className="flex">
                        {status && <ToggleButton
                            name="toggleInactive"
                            key="toggleInactive"
                            checked={showInactive} 
                            onChange={(e) => setShowInactive(e.value)} 
                            onIcon={<FaFilterCircleXmark/>}
                            offIcon={<FaFilter />}
                            onLabel="&nbsp;Todos"                         
                            offLabel="&nbsp;Ativos"/>}
                        {colView && <MultiSelect
                            name="columnView"
                            key="columnView"
                            maxSelectedLabels={0}                        
                            selectedItemsLabel={`${visibleColumns?.length}/${columnOptions?.length}`} 
                            value={visibleColumns.map(col => col.field)}
                            options={columnOptions}
                            onChange={(e) => columns && setVisibleColumns(columns.filter(col => e.value.includes(col.field)))}
                            placeholder="Selecione as colunas"
                        />}
                    </div>
                </div>
                {
                    data && !loading &&
                    (<DataTable
                        {...DataTableProps}
                        {...(stripedRows && {stripedRows:true})}
                        {...(scrollable && {scrollable:true,scrollHeight:'calc(100vh - 165px)'})}
                        size="small"
                        value={showInactive||!status ? data : data.filter(r => statusOn?r.status==statusOn:r.status)} 
                        dataKey={datakey}
                        {...(pagination && {paginator:true,rows:pagination,rowsPerPageOptions:[10, 25, 50, 100, 500]})}
                        rowExpansionTemplate={rowExpansionTemplate}
                        expandedRows={expandedRows}
                                    
                        onRowToggle={(e)=>setExpandedRows(e.data)}
                        rowClassName={(row)=>{return rowClassName ? rowClassName(row) : (status && (statusOn?row[status]!=statusOn:!row[status])?'table-danger':'')}} >
                        {rowExpansionTemplate && 
                            <Column key='cellExpansion' expander={true} style={{ width: '5rem' }} />
                        }
                        
                        {visibleColumns 
                            && visibleColumns.map((c,i)=>{
                                delete c.editor;
                                return <Column {...(c.filter && filterCol(c.filter))} sortable={c.sortable!==undefined?c.sortable:true} key={`col-${c.field}`} {...c} ></Column>
                            })
                        }
                        {!visibleColumns && (<DynCol data={data} />)}                        
                        {((apiURL || status || form) && (btnEdit)) && (
                            <Column 
                                key='cellAction'
                                header="Ações" 
                                body={(rowData)=>{
                                    return <ActionButtons
                                        row={rowData}                                        
                                        edit={apiURL && edit}
                                        del={apiURL && btnDelete}
                                        status={status && statusToggle}
                                        statusValue={statusOn && rowData.status==statusOn}
                                        view={form && btnView && view}
                                        toggleStatus={toggleStatus}
                                        acDelete={acDelete}
                                    />}
                                }
                            />
                        )}
                    </DataTable>)
                }
                {form && 
                    <form className="" onSubmit={handleSubmit(onSubmit)} >                    
                    <Dialog 
                        footer={(formView !==0 && formView!==3) && <ButtonForm onClick={handleSubmit(onSubmit)} formView={formView} />} 
                        closeOnEscape={formView===3} 
                        header={titleAction} 
                        draggable={false} 
                        visible={formView} 
                        position="top"
                        {...DialogProps}
                        onHide={() => {if (!formView) return; setFormView(0); }}
                    >
                        {/* {formTemplate()} */}
                        {form(formView)}
                    </Dialog>
                    </form>
                }
                </Card>
            </>}
            </>
        </div>
    )
};

export const DynCol = ({data}) => {    
    const col = Object.keys(data[0] || {}).map((key) => ({
      field: key,
      header: key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' '),
    }));
    
    return (         
        col.map((col, index) => (
          <Column key={index} field={col.field} header={col.header} />
        ))
    );
};

export default CadastroTemplate;
