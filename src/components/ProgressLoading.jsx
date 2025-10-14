import { ProgressSpinner } from "primereact/progressspinner";

const ProgressLoading = () => {
    return (
        <div className='flex align-items-center w-full'>
            <ProgressSpinner strokeWidth='8' style={{width: '50px', height: '50px'}} />            
        </div>
    )
}

export default ProgressLoading;