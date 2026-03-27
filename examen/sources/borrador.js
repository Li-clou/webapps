
function calcularCobro(horas){
    if(horas==0){
        return 0
    }elif(horas>0 && horas<=2)
    {  
        return horas*30
    }
};

module.exports={calcularCobro};
