import { Card } from "primereact/card";
import { FaQuestion } from "react-icons/fa";

const CardView = ({title,content,icon,hint,theme,color="blue",size=2,...props}) => {

    const themes = [
        {id:"gray",style:"bg-gray-500 text-white"},
        {id:"yellow",style:"bg-yellow-500 text-white"},
        {id:"red",style:"bg-red-500 text-white"},
        {id:"green",style:"bg-green-500 text-white"},
        {id:"blue",style:"bg-primary"},
    ]
    let setColor;

    if (!theme){
        const th = themes.find(f=>f.id===color);        
        setColor = th.style;
    }else{
        setColor=theme;
    }

    return <div className={`col-${size}`}>
        <Card {...props} className={`card-view custom-tootip ${setColor}`} title={title}  data-pr-tooltip={hint}>
            <div className="flex justify-content-between">
                {icon}
                {content}
            </div>            
        </Card>
    </div>
}

export default CardView;