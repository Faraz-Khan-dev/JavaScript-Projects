const btnEl=document.getElementById("btn")
const BMIinputEl=document.getElementById("bmi-result")
const weightConditionEl=document.getElementById("weight-condition")

function CalculateBMI(){
    const heightValue=document.getElementById("height").value / 100
    const weightValue=document.getElementById("weight").value
    const BMIValue= weightValue / (heightValue * heightValue)

    BMIinputEl.value = BMIValue.toFixed(2)

    if (BMIValue < 18.5 ) {
        weightConditionEl.innerText = "Under Weight"
        weightConditionEl.style.backgroundColor= "Yellow"
        weightConditionEl.style.fontWeight = "bold"
    }
    else if(BMIValue >= 18.5 && BMIValue <= 24.9){
        weightConditionEl.innerText = "Normal Weight"
         weightConditionEl.style.backgroundColor= "Green"
        weightConditionEl.style.fontWeight = "bold"
    }
    else if(BMIValue >= 25 && BMIValue <= 29.9){
        weightConditionEl.innerText= "Over Weight"
         weightConditionEl.style.backgroundColor= "Red"
        weightConditionEl.style.fontWeight = "bold"
    } 
    else if(BMIValue >= 30){
        weightConditionEl.innerText= "Obesity"
         weightConditionEl.style.backgroundColor= "Red"
        weightConditionEl.style.fontWeight = "bold"
    } 
}

btnEl.addEventListener("click", CalculateBMI)