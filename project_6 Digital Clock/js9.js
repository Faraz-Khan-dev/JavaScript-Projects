const hourEl=document.querySelector(".hours")
const minuteEl=document.querySelector(".minutes")
const secondEl=document.querySelector(".seconds")
const ampmEl=document.querySelector(".ampm")


function updateClock(){
    let h = new Date().getHours()
    let m = new Date().getMinutes()
    let s = new Date().getSeconds()
    let ampm="AM"

    if (h>=12){
        if(h>12){
        h=h-12       // if h=13 then it will become 1 and so om
    }   
        ampm="PM"
    }

h= h<10 ? "0" + h : h       // here ? means use this  ,    and : means otherwise  (means it will write 01,02,03 .... till 09)
m= m<10 ? "0" + m : m       
s= s<10 ? "0" + s : s       

    hourEl.innerText=h;
    minuteEl.innerText=m;
    secondEl.innerText=s;
    ampmEl.innerText=ampm;

    setTimeout(()=>{
      updateClock()
    }, 1000)
}

updateClock()
