
export const DateDiff = (dt1,dt2=null) => {    
    const data = new Date(dt1);
    let dataAtual;
    if (dt2){
        dataAtual = new Date(dt2);
    }else{
        dataAtual = new Date();
    }    
    data.setHours(0, 0, 0, 0);
    dataAtual.setHours(0, 0, 0, 0);
    const diferenca = dataAtual - data;
    const diasDeAtraso = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    return diasDeAtraso;
}

export const ymd2dmy = (_dt,red=false) => {
    try{        
        if (_dt === null){            
            return "-";
        }        
        const dt = _dt.toString().replace("T"," ");
        const dat = dt.split(' ');    
        let hr = (dat[1])?(dat[1].split('.'))[0]:null;

        if (hr === '00:00:00'){
            hr = "";
        }
        
        const d = dat[0].split('-');
        if (red){            
            return d[2]+"/"+d[1]+"/"+d[0].substr(2,2)+(hr?" "+hr.substr(0,5):"");
        }else{            
            return d[2]+"/"+d[1]+"/"+d[0]+(hr?" "+hr:"");
        }
    }catch (error){
        return _dt;
    }
}

export const DateAddDays = (days,date=null) => {
    if (days == 0){
        return new Date();
    }
    let dt;
    dt = date||new Date();    
    dt.setDate(dt.getDate() + parseInt(days));
    return dt;
}

export const dmy2ymd = (dt) => {
    try{
        const dat = dt.split(' ');
        const hr = dat[1]?dat[1].split('.')[0]:null;
        const d = dat[0].split('/');
        return d[2]+"-"+d[1]+"-"+d[0]+(hr?" "+hr:"");
    }catch(error){
        return dt;
    }
}

export const date2ymd = (dt) => {
    const year = dt.getFullYear();
    const month = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export const date2dmy = (dt) => {
    const year = dt.getFullYear();
    const month = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');

    return ymd2dmy(`${year}-${month}-${day}`);
}