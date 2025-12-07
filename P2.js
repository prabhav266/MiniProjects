const prompt = require("prompt-sync")()

function getNumber(Number){
    while(true){
        number = parseFloat(prompt("Enter number "+Number+": "))
        if(isNaN(number)){
            console.log("Invalid input")
        }else{
            return number
        }
    }
}

const number1 = getNumber('1');
const number2 = getNumber('2');
const operator = prompt("Enter operator: ")
let valid = true;

switch(operator){
    case "+":
        result = number1+number2
        console.log(result)
        break;
    case "-":
        result = number1 - number2
        break;
    case "*":
        result = number1*number2
        break;
    case "/":
        if(number2===0){
            valid = false
            console.error("Zero Division error.")
        }
        result = number1/number2
        break;
    case "%":
        result = number1%number2
        break;
    default:
        console.log("Invalid Operator")
        valid = false;
        break;
}
if(valid)
console.log(number1,operator,number2,"=",result)

