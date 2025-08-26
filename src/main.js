const suma = function(a,b){
    return a + b;    
}
const resta = function(a,b){
    return a - b;    
}
const multiplicacion = function(a,b){
    return a * b;    
}
const division = function(a,b){
  if (b === 0) {
    return "Error. No se puede dividir entre 0"
  }
    return a / b;    
}
const Calculadora = +prompt ("Selecciona una opcion\n 1. Sumar\n 2. Restar\n 3. Multiplicar\n 4. Dividir");
switch (Calculadora){
  case 1: 
    const sum1 = +prompt ("Ingresa un numero");
    const sum2 = +prompt ("Ingresa otro numero");
    alert(suma(sum1,sum2));
    break;
  case 2:
    const res1 = +prompt ("Ingresa un numero");
    const res2 = +prompt ("Ingresa otro numero");
    alert(resta(res1,res2));
    break;
  case 3:
    const mult1 = +prompt ("Ingresa un numero")
    const mult2 = +prompt ("Ingresa otro numero")
    alert(multiplicacion(mult1,mult2));
    break
  case 4:
    const div1 = +prompt ("Ingresa un numero")
    const div2 = +prompt ("Ingresa otro numero")
    alert(division(div1,div2));
    break
  default:
    alert ("Opcion no valida")
}
