
/*function calcularCobro(horas){
    return horas
};
*/
/*function calcularCobro(horas){
     if(horas==0){
        return 0
    }else{
        return horas
    }

*/


/*function calcularCobro(horas){
    const resultado=0; 
    if(horas==0){
        return 0
    }
    if(horas<=1 && horas>3){
        resultado=horas*30;
    }

    return resultado;
        
}
*/
/*function calcularCobro(horas){
    let resultado=0; 
    if(horas==0){
        return 0
    }else if(horas>0 && horas<=3){
        resultado=horas*30;
    }

    return resultado;
}
*/

function calcularCobro(horas){
    if(horas >0 && horas<=2){
        return horas * 30;
    }else if(horas >2 && horas<=5){
        return horas *25
    }else if (horas>5){

        return horas*20;
    }else if (horas<0){
        return "Error eso no se vale";
    }else{
        return 0;
    }
}
module.exports={calcularCobro};
