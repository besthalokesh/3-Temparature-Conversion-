const inputNumber = document.getElementById("inputNumber");
const tofarhenheit = document.getElementById("tofarhenheit");
const tocelcius = document.getElementById("tocelcius");
const results = document.getElementById("results");

let temp;

function convert(){
    if(tofarhenheit.checked){
        temp = Number(inputNumber.value);
        temp = temp * 9 / 5 + 32;
        results.textContent = temp.toFixed(1) + "°f";
    }
    else if(tocelcius.checked){
        temp = Number(inputNumber.value);
        temp = (temp - 32) * (5 / 9);
        results.textContent = temp.toFixed(1) + "°c"
    }
    else{
        results.textContent= " Select a unit ..😠"
    }
}