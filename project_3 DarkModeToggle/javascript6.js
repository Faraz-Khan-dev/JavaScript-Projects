const inputEl=document.querySelector('.input')
const body=document.querySelector('body')

// below both lines are use as what i wrote in line 14
inputEl.checked = JSON.parse(localStorage.getItem("mode")) || false;
updatecolor();

// we can use click on checkbox but it can give some errors that's why we use input on checkbox
inputEl.addEventListener("input", function(){
    updatecolor()
    updatelocalStorage()
})

// this function is for when we toggle button and left the page and when we again open the page it will be black color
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
