import { FaCheckCircle, FaHotjar, FaQuestionCircle, FaTimesCircle, FaNotEqual, FaEquals, FaSearch, FaBox, FaRobot, FaSms, FaWhatsapp } from "react-icons/fa";
import { BiSolidError } from "react-icons/bi";
import { FaFilterCircleXmark } from "react-icons/fa6";
import { SlCallOut } from "react-icons/sl";
import { MdEmail } from "react-icons/md";

export class ConstCarteira{
    static STATUS = [
        {id:"A",label:'Ativo',severity:"success"},        
        {id:"I",label:'Implantação',severity:"info"},
        {id:"H",label:'Histórico',severity:"warning"},
        {id:"E",label:'Excluída',severity:"danger"}
    ]
}

export class ConstCliente{
    static STATUS = [
        {id:"A",label:'Ativo',severity:"success"},
        {id:"D",label:'Devolvido',severity:"danger"},
        {id:"Q",label:'Quitado',severity:"warning"},
        {id:"E",label:'Expirado',severity:"danger"},
    ]
}

export class ConstAcordo{
    static STATUS = [
        {id:"A",label:'Ativo',severity:'succes',table:'table-success'},
        {id:"N",label:'Inativo',severity:'danger',table:'table-danger'},
        {id:"P",label:'Pendente',severity:'warning',table:'table-warning'},
        // {id:"Q",label:'Quebrado',severity:'danger'},
        // {id:"P",label:'Quebrado com pgto',severity:'warning'},
        // {id:"L",label:'Liquidado',severity:'success'},
        // {id:"C",label:'Cancelado',severity:'danger'},
    ]

    static SUBSTATUS = [
        {id:"A",label:"Aberto",severity:"info"},
        {id:"P",label:"Parcial",severity:"success"},
        {id:"K",label:"Quebr Prazo",severity:"warning"},
        {id:"Q",label:"Quebr Manual",severity:"warning"},
        {id:"R",label:"Quebr Credor",severity:"warning"},
        {id:"G",label:"Quebr c/ pgto",severity:"warning"},
        {id:"L",label:"Liquidado",severity:"success"},
        {id:"C",label:"Cancelado",severity:"danger"},
        {id:"J",label:"Rejeitado",severity:"warning"},
        {id:"E",label:"Erro (API)",severity:"danger"},
    ]
}

export class ConstTel{
    static STATUS = [
        {id:"H","label":"Hot","icon":<FaHotjar/>,"severity":"danger"},
        {id:"C","label":"Correto","icon":<FaCheckCircle/>,"severity":"success"},
        {id:"N","label":"Indefinido","icon":<FaQuestionCircle/>,"severity":"primary"},
        {id:"I","label":"Incorreto","icon":<BiSolidError />,"severity":"warning"},
        {id:"X","label":"Inválido","icon":<FaTimesCircle/>,"severity":"danger",visible:false},
    ];

    static TIPO = [
        {id:"P","label":"Pessoal"},
        {id:"C","label":"Comercial"},
        {id:"R","label":"Residêncial"},
        {id:"O","label":"Outros"}
    ];

    static STATUS_WHATS = [
        {id:'N','label':'Não'},
        {id:'P','label':'Possuí'},
        {id:'C','label':'Correto'},
    ]

    static TURNO = [
        {label:'Indefinido',id:null},        
        {label:'Manhã',id:"M"},
        {label:'Tarde',id:"T"},
        {label:'Noite',id:"N"},
        {label:'Final de semana',id:"F"}
    ]
}

export class ConstEmail{
    static STATUS = [
        {id:"H","label":"Hot","icon":<FaHotjar/>,"severity":"danger"},
        {id:"C","label":"Correto","icon":<FaCheckCircle/>,"severity":"success"},
        {id:"N","label":"Indefinido","icon":<FaQuestionCircle/>,"severity":"primary"},
        {id:"I","label":"Incorreto","icon":<FaTimesCircle/>,"severity":"warning"},
        {id:"X","label":"Inválido","icon":<FaTimesCircle/>,"severity":"danger"},
    ];

    static TIPO = [
        {id:"P","label":"Pessoal"},
        {id:"C","label":"Comercial"},        
        {id:"O","label":"Outros"}
    ];
}

export class ConstEndereco{
    static STATUS = [
        {id:"H","label":"Hot","icon":<FaHotjar/>,"severity":"danger"},
        {id:"C","label":"Correto","icon":<FaCheckCircle/>,"severity":"success"},
        {id:"N","label":"Indefinido","icon":<FaQuestionCircle/>,"severity":"primary"},
        {id:"I","label":"Incorreto","icon":<FaTimesCircle/>,"severity":"warning"},
        {id:"X","label":"Inválido","icon":<FaTimesCircle/>,"severity":"danger"},
    ];
    static TIPO = [
        {id:"N","label":"Indefinido"},
        {id:"P","label":"Pessoal"},
        {id:"C","label":"Comercial"},
        {id:"R","label":"Referência"},
        {id:"L","label":"Localizado"},
        {id:"O","label":"Outros"}
    ];
    static UF = [
        { id: "AC", label: "Acre",                regiao: "Norte"       },
        { id: "AL", label: "Alagoas",             regiao: "Nordeste"    },
        { id: "AP", label: "Amapá",               regiao: "Norte"       },
        { id: "AM", label: "Amazonas",            regiao: "Norte"       },
        { id: "BA", label: "Bahia",               regiao: "Nordeste"    },
        { id: "CE", label: "Ceará",               regiao: "Nordeste"    },
        { id: "DF", label: "Distrito Federal",    regiao: "Centro-Oeste"},
        { id: "ES", label: "Espírito Santo",      regiao: "Sudeste"     },
        { id: "GO", label: "Goiás",               regiao: "Centro-Oeste"},
        { id: "MA", label: "Maranhão",            regiao: "Nordeste"    },
        { id: "MT", label: "Mato Grosso",         regiao: "Centro-Oeste"},
        { id: "MS", label: "Mato Grosso do Sul",  regiao: "Centro-Oeste"},
        { id: "MG", label: "Minas Gerais",        regiao: "Sudeste"     },
        { id: "PA", label: "Pará",                regiao: "Norte"       },
        { id: "PB", label: "Paraíba",             regiao: "Nordeste"    },
        { id: "PR", label: "Paraná",              regiao: "Sul"         },
        { id: "PE", label: "Pernambuco",          regiao: "Nordeste"    },
        { id: "PI", label: "Piauí",               regiao: "Nordeste"    },
        { id: "RJ", label: "Rio de Janeiro",      regiao: "Sudeste"     },
        { id: "RN", label: "Rio Grande do Norte", regiao: "Nordeste"    },
        { id: "RS", label: "Rio Grande do Sul",   regiao: "Sul"         },
        { id: "RO", label: "Rondônia",            regiao: "Norte"       },
        { id: "RR", label: "Roraima",             regiao: "Norte"       },
        { id: "SC", label: "Santa Catarina",      regiao: "Sul"         },
        { id: "SP", label: "São Paulo",           regiao: "Sudeste"     },
        { id: "SE", label: "Sergipe",             regiao: "Nordeste"    },
        { id: "TO", label: "Tocantins",           regiao: "Norte"       }
    ];
    

}

export class ConstMailing{

    static DELIMITADOR = [
        {id:"CSV",label:"Ponto e Virgúla (;)"},
        {id:"TXT",label:"Virgúla (,)"},
        {id:"TAB",label:"Tabulação (Excel)"}
    ]

    static LAYOUT = [
        {
            label:"CPF/CNPJ",
            items: [
                {label:"Somente CPF",value:"CPF"},
                {label:"CPF;DDD+Telefone",value:"CPF;FONE"},
                {label:"CPF;DDD;Telefone",value:"CPF;DDD;TELEFONE"},
            ]
        },
        {
            label:"Id Cliente (interno)",
            items: [
                {label:"Somente Id.",value:"ID"},
                {label:"Id;DDD+Telefone",value:"ID;FONE"},
                {label:"Id;DDD;Telefone",value:"ID;DDD;TELEFONE"},
            ]
        },
        {
            label:"Cód Cliente (externo)",
            items: [
                {label:"Somente Código",value:"COD"},
                {label:"Cód;DDD+Telefone",value:"COD;FONE"},
                {label:"Cód;DDD;Telefone",value:"COD;DDD;TELEFONE"},
            ]
        },
        {
            label:"Contrato",
            items: [
                {label:"Somente Contrato",value:"CONTRATO"},
                {label:"Somente Id Externo",value:"CONTR_ID_EXTERNO"}
            ]
        }
    ]

    static LAYOUT_CLIENTE = [
        { id: 'sem-filtro', label: "Sem Filtro", icon: <FaFilterCircleXmark />},
        { id: "CPF", label: "CPF/CNPJ"},
        { id: "ID", label: "Id. Cliente (Interno)"},
        { id: "NOME", label: "Nome"},
        { id: "COD", label: "Cód Cliente (Credor)"},
        { id: "CONTR", label: "Contrato"},
    ];
    
    static LAYOUT_CONTATO = [
        { id: 'sem-filtro', label: "Sem Filtro", icon: <FaFilterCircleXmark />},
        { id: "TEL", label: "Telefone"},
        { id: "EM", label: "Email"}
    ];
    
    static OPERACAO = [
        { id: 'sem-filtro', label: "Não filtrar", icon: <FaFilterCircleXmark />},
        { id: 'C', label: "Inclusão", icon: <FaEquals />},
        { id: 'N', label: "Exclusão", icon: <FaNotEqual />},
    ];

    static ORDEM = [
        { id: 'V', label: "Valores"},
        { id: 'A', label: "Atraso"},
        { id: 'ST', label: "Status Telefone"},
        { id: 'TT', label: "Tipo Telefone"},
        { id: 'PT', label: "Pontuação Telefone"},
    ];

}

export class CONSTSentido {
    static SENTIDO = [
        { id: 'AÇÕES', severity: 'help' , icon: <FaBox />},
        { id: 'PESQUISA', severity: 'info', icon: <FaSearch />},
        { id: 'ATIVO', severity: 'success', icon: <SlCallOut />}
    ]
}

export class ConstOcorrencia {
    static TIPO_VISUAL = [
        { id: 'T', label: 'Ambos'},
        { id: 'A', label: 'Com acordo'},
        { id: 'S', label: 'Sem acordo'},
    ]

    static CAMPO_OBRIGATORIO = [
        {id : "O", label: "Obrigatório"},
        {id : "N", label: "Opcional"},
        {id : "I", label: "Invisível"}
    ]
}

export class ConstFilaCob {
    static ACOES = [
        {id:"N",label:"Nenhuma"},
        {id:"O",label:"Operação"},
        {id:"D",label:"Digital"},
        {id:"T",label:"Todos"}
    ];
}

export class ConstAcoes{
    static TIPO = [
        {id:"U",label:"Ura",icon:<FaRobot size={15} style={{marginRight:"2px"}}/>,severity:'info'},
        {id:"S",label:"SMS",icon:<FaSms size={15} style={{marginRight:"2px"}}/>,severity:'danger'},
        {id:"E",label:"E-mail",icon:<MdEmail size={15} style={{marginRight:"2px"}}/>,severity:'primary'},
        {id:"W",label:"WhatsApp",icon:<FaWhatsapp size={15} style={{marginRight:"2px"}}/>,severity:'success'},
    ]
}

export class ConstImportacao{
    static TIPO = [
        {id:"T",label:"Texto"},
        {id:"D",label:"Data"},
        {id:"V",label:"Valor"},
        {id:"I",label:"Inteiro"},
        {id:"C",label:"CPF"},
    ]
}

export class ConstGeral{
    static SEMANA = [        
        {value:0,label:"Dom",disabled:true},
        {value:1,label:"Seg"},
        {value:2,label:"Ter"},
        {value:3,label:"Qua"},
        {value:4,label:"Qui"},
        {value:5,label:"Sex"},
        {value:6,label:"Sáb"}
    ];
}

export class RegrasCorrecao{
    static TIPO_CALCULO = [
        {value:"JC",label:"Juros composto"},
        {value:"JS",label:"Juros simples"},
        {value:"PE",label:"Percentual"},
        {value:"VF",label:"Valor fixo"},
    ]

    static APLICAR_SOBRE = [
        {value:"P",label:"Principal"},
        {value:"A",label:"Acumulado"}
    ]

    static CAMPOS_SAIDA = [
        {value:"juros",label:"Juros"},
        {value:"multa",label:"Multa"},
        {value:"encargos",label:"Encargos"},
        {value:"taxa",label:"Taxa"},
        {value:"honorario",label:"Honorário"}
    ]
}

export class RegrasDesconto{
    static TIPO_CALCULO = [
        {value:"PD",label:"Percentual desconto"},
        {value:"VD",label:"Valor desconto"}
    ]
}

export class RegrasNegociacao{
    static TIPO_CALCULO = [
        {value:"JC",label:"Juros composto"},
        {value:"JS",label:"Juros simples"},
        {value:"PE",label:"Percentual"},
        {value:"VF",label:"Valor fixo"},
        {value:"VP",label:"Valor parcela"},
    ]

    static FORMAPGTO = [
        {value:"B",label:"Boleto"},
        {value:"P",label:"PIX"},
        {value:"L",label:"Pgto Loja"},
        {value:"D",label:"Depósito"},
        {value:"F",label:"Fatura original"}
    ]
}

export class Bancos{
    static LISTA = ["BRADESCO","SICREDI"]
}

export class Discadores{
    static LISTA = [
        {value:"O",label:"Olos"},
        {value:"3",label:"3C+"},
        {value:"T",label:"Talk"},
        {value:"I",label:"Izzycall"},
    ]
}

export class FornecedoresSMS{
    static LISTA = [
        {value:"AVANT",label:"Avant"}
    ]
}