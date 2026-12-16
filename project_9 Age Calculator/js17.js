const btnEl=document.querySelector(".btn")
const birthdayEl=document.querySelector("#birthday")
const resultEl=document.querySelector("#result")

const CurrentYear=new Date()

function CalculateAge(){
 const birthdayValue=birthdayEl.value

const birthdaydate=new Date(birthdayValue)
// console.log(birthdaydate.getFullYear());


if(birthdayValue==""){
    alert("Please Enter your birthday")
}
else{
   let age=CurrentYear.getFullYear() - birthdaydate.getFullYear()
   const month=CurrentYear.getMonth() - birthdaydate.getMonth()

   if(month <0 || ( month ==0 && CurrentYear.getDate() < birthdaydate.getDate())){
    age --
   }

    resultEl.innerHTML=`Your age is ${age} ${age > 1 ? "years" : "year"} old`
}


}

btnEl.addEventListener("click",CalculateAge)