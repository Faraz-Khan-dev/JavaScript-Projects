const celciusEl=document.getElementById("celcius")
const fehrenheitEl=document.getElementById("fehrenheit")
const kelvinEl=document.getElementById("kelvin")


 function calculateTemp(event){
 const currentValue = +event.target.value   // start me + ka matlab hai ye hame number dega string nahi QK by default wo value string hoti hai unput wali(html)
                                           // event.target.value      ye hame html k input se value dedega
switch (event.target.name) {
    case "celcius":
        kelvinEl.value = (currentValue + 273.32).toFixed(2)            // . ka baad 2 numbers dega maximum
        fehrenheitEl.value = (currentValue * 1.8 + 32).toFixed(2)
        break;
    case "fehrenheit":
        kelvinEl.value = ((currentValue - 32)/ 1.8 + 273.32).toFixed(2)
        celciusEl.value = ((currentValue - 32) / 1.8).toFixed(2)
        break;
    case "kelvin":
        celciusEl.value = (currentValue - 273.32).toFixed(2)
        fehrenheitEl.value = ((value - 273.32) * 1.8 + 32).toFixed(2)
        break;
        

    default:
        break;
}




//  Use Switch Statement    OR    Below If, Else if   





// if(event.target.name == "celcius"){
//     kelvinEl.value = (currentValue + 273.32).toFixed(2)            
//     fehrenheitEl.value = (currentValue * 1.8 + 32).toFixed(2) 
// }
// else if(event.target.name == "fehrenheit"){
//     kelvinEl.value = ((currentValue - 32)/ 1.8 + 273.32).toFixed(2)
//     celciusEl.value = ((currentValue - 32) / 1.8).toFixed(2)
// }
// else if(event.target.name == "kelvin"){
//     celciusEl.value = (currentValue - 273.32).toFixed(2)
//     fehrenheitEl.value = ((value - 273.32) * 1.8 + 32).toFixed(2)

// }
 }