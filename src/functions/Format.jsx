import React from "react";
import { ymd2dmy } from "./FuncDate";

export const FormatTelefone = (v) => {    
    if (!v){
        return '';
    }
    if (String(v).length === 10){
        
        return "("+v.toString().substr(0,2)+")"+v.toString().substr(2,4)+'-'+v.toString().substr(6);
    }else{
        return "("+v.toString().substr(0,2)+")"+v.toString().substr(2,5)+'-'+v.toString().substr(7);
    }
}

export const soNumero = (valor) => {
    return valor.replace(/\D/g, "");
}

export const MaskCPF = (valor,oculto=true)  => { 
    try {
        valor = valor.replace(/\D/g, ""); // Remove tudo o que não é dígito

        if (valor.length <= 11) { // CPF
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2"); // Coloca um ponto entre o terceiro e o quarto dígitos
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2"); // Coloca um ponto entre o sexto e o sétimo dígitos
            valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); // Coloca um hífen entre o nono e o décimo dígitos

            if (oculto) {
                valor = valor.substr(0, 8) + "***-**"; // Oculta parte do CPF
            }
        } else { // CNPJ
            valor = valor.replace(/(\d{2})(\d)/, "$1.$2"); // Coloca um ponto entre o segundo e o terceiro dígitos
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2"); // Coloca um ponto entre o quinto e o sexto dígitos
            valor = valor.replace(/(\d{3})(\d)/, "$1/$2"); // Coloca uma barra entre o oitavo e o nono dígitos
            valor = valor.replace(/(\d{4})(\d{2})$/, "$1-$2"); // Coloca um hífen entre o décimo terceiro e décimo quarto dígitos

            if (oculto) {
                valor = valor.substr(0, 12) + "****-**"; // Oculta parte do CNPJ
            }
        }
    } catch (e) {
        console.error("Erro ao formatar o valor:", e);
    }
    return valor;
};

export const nl2br = (text) => {
    if (!text){
        return "";
    }
    return text?.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
};

export const formataValor = (v,tp) => {
    if (tp == 'string'){
        return v;
    }
    if (tp == 'boolean'){
        return v?'Sim':'Não';
    }
    if (tp == 'date'){
        return ymd2dmy(v);
    }
    if (tp == 'string'){
        return ymd2dmy(v);
    }
    if (tp == 'number'){
        return ValorBR(v);
    }
    if (tp == 'money'){
        return ValorBR(v,true);
    }
    return '---';
}

export const PrimUltNome = (nome, title = true) => {    
    if (!nome){
        return;
    }
    const p = initCap(nome).split(' ');
    return (<span title={title && nome}>
        {p[0]} {p[p.length-1]}
    </span>);
}

export const initCap = (str) => {
    try{
        if (!str) return "";
        return str
            .toLowerCase()
            .replace(/\b\w/g, (char) => char.toUpperCase());
    }catch{
        return "";
    }
}

export const LinhaDigitavel = (numero) => {    
  if (!numero || numero.length !== 47) return numero;

  const campo1 = `${numero.substring(0, 5)}.${numero.substring(5, 10)}`;
  const campo2 = `${numero.substring(10, 15)}.${numero.substring(15, 21)}`;
  const campo3 = `${numero.substring(21, 26)}.${numero.substring(26, 32)}`;
  const campo4 = numero.substring(32, 33); // Dígito verificador
  const campo5 = numero.substring(33);     // Fator vencimento + valor

  return `${campo1} ${campo2} ${campo3} ${campo4} ${campo5}`;
}

export const primeiroUltimoNome = (nome) => {
    const nomes = nome.split(" ");
    return nomes[0]+" "+nomes[nomes.length-1];
}

export const MaskNome = (nome, oculto = true) => {    
    try{
        const nomes = nome.split(" ");
        const nomesProcessados = nomes.map((parte, index) => {
            if (index === 0 || index === nomes.length - 1) {
                return parte;
            } else {
                return oculto ? '*'.repeat(parte.length) : parte;
            }
        });
    
        if (oculto) {
            return nomesProcessados.join(" ");
        } else {
            return nome;
        }
    }catch{

    }
    return nome;
}

export const ValorBR = (vl,showSymbol=true,prec=2,valnull='-') => {        
    if (vl==null){
        return valnull;
    }
    vl = vl*1;
    return vl.toLocaleString('pt-br', { 
        minimumFractionDigits: prec,
        maximumFractionDigits: prec,
        style: showSymbol? 'currency' : 'decimal',
        currency: 'BRL'
    });
}