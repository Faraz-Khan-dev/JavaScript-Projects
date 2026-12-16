
const startEl=document.getElementById("start")
const stopEl=document.getElementById("stop")
const resetEl=document.getElementById("reset")
const timerEl=document.getElementById("timer")


let interval;

let timeLeft=1500    // 1500 seconds= 25 minutes

updateTimer()
function updateTimer() {
    let minutes= Math.floor(timeLeft/60)
    let seconds= timeLeft%60
    let formattedTime= `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`   // toString() karenge to ye minutes string me convert hoga aur hame padstart ka access mil sake ga,    padStart(2,"0") ia 2 ka matlab hai k 2 digit hone chahiye agr pehle digit nahi hai(1 to 9 ) to usko start me 0 laga do

    timerEl.innerHTML= formattedTime
}

function startTimer(){
interval=setInterval(()=>{
    timeLeft--;
   updateTimer()
   if(timeLeft==0){
    clearInterval(interval)   // agr ye aur neeche timeLeft ko value assign nahi karenge to timer -ve me chala jaega
    alert("Alert !")
    timeLeft=1500;
   }
},1000)

}

function stopTimer(){
    clearInterval(interval)
}


function resetTimer(){
    clearInterval(interval)
    timeLeft=1500
    updateTimer()
}

startEl.addEventListener("click", startTimer)
stopEl.addEventListener("click", stopTimer)
resetEl.addEventListener("click", resetTimer)

