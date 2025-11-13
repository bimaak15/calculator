function appendValue(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById('display').value = "";
}

function calculate(){
    const display = document.getElementById("display");

    if(display.value === "1+1"){
        display.value = "goblok";
        return;
    }

    try{
        display.value = eval(display.value)
    }catch{
        display.value = "Error";
    }
}