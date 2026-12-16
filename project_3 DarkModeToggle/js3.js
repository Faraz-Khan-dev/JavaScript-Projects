const inputEl=document.querySelector('.input')
const body=document.querySelector('body')


inputEl.checked = JSON.parse(localStorage.getItem("mode")) || false;
updatecolor();


inputEl.addEventListener("input", function(){
    updatecolor()
    updatelocalStorage()
})


function updatelocalStorage(){
localStorage.setItem("mode",JSON.stringify(inputEl.checked))
}


function updatecolor(){
    if(inputEl.checked){
    body.style.background="black"
    }
    else{
        body.style.background="white"    
    }
}
